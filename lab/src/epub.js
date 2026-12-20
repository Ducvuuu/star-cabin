// Minimal EPUB reader for the reading test: unzips the book in the browser and turns it into
// plain sections of paragraphs (with italic ranges) that the cabin lays out itself.
// Handles EPUB 2 and 3 (container.xml -> OPF -> spine). No DRM, no images, no CSS.

import JSZip from 'jszip';

const BLOCK = new Set(['p', 'div', 'li', 'dd', 'dt', 'blockquote', 'pre', 'address', 'figcaption', 'tr', 'td', 'th', 'caption']);
const HEADING = /^h[1-6]$/;
const SKIP = new Set(['script', 'style', 'svg', 'img', 'image', 'math', 'audio', 'video', 'object', 'iframe', 'head', 'nav']);
const ITALIC = new Set(['i', 'em', 'cite', 'var', 'dfn']);
const XHTML_TYPES = /x?html|xml/;
const BR = '\u2028'; // stands for <br> while collecting text; line breaks in the source are just spaces

// Paragraph indent: troika has no first-line indent, so non-breaking spaces stand in for it.
export const INDENT = '\u00A0\u00A0\u00A0\u00A0';

function dirOf(path) {
  const i = path.lastIndexOf('/');
  return i < 0 ? '' : path.slice(0, i + 1);
}

function resolve(base, href) {
  const parts = (dirOf(base) + decodeURIComponent(href.split('#')[0])).split('/');
  const out = [];
  for (const p of parts) {
    if (p === '..') out.pop();
    else if (p !== '.' && p !== '') out.push(p);
  }
  return out.join('/');
}

function parseXml(text, type = 'application/xhtml+xml') {
  let doc = new DOMParser().parseFromString(text, type);
  if (doc.getElementsByTagName('parsererror').length && type !== 'text/html') {
    // Some books ship sloppy XHTML; the HTML parser forgives it.
    doc = new DOMParser().parseFromString(text, 'text/html');
  }
  return doc;
}

const local = (el) => (el.localName || el.nodeName || '').toLowerCase();
const epubType = (el) => el.getAttribute?.('epub:type') || el.getAttributeNS?.('http://www.idpf.org/2007/ops', 'type') || '';

function firstText(doc, name) {
  const el = doc.getElementsByTagNameNS('*', name)[0] || doc.getElementsByTagName('dc:' + name)[0];
  return el?.textContent.trim() || '';
}

// Walks one XHTML body and returns blocks: { kind: 'heading'|'para'|'break', text, italics, quote }
function extractBlocks(body) {
  const blocks = [];
  let cur = null;

  const open = (kind, extra = {}) => {
    cur = { kind, text: '', italics: [], ...extra };
  };
  const close = () => {
    if (!cur) return;
    // collapse whitespace while keeping italic ranges in step
    const raw = cur.text;
    let out = '';
    const map = new Int32Array(raw.length + 1);
    let space = true;
    for (let i = 0; i < raw.length; i++) {
      map[i] = out.length;
      const ch = raw[i];
      if (ch === BR) {
        if (out) out = out.replace(/ $/, '') + '\n'; // a <br>, but never at the start
        space = true;
      } else if (/\s/.test(ch)) {
        // runs of spaces (non-breaking ones included, which some books use for layout) become one
        // space; a lone non-breaking space between words stays one
        if (!space) out += ch === '\u00A0' && raw[i + 1] && !/\s/.test(raw[i + 1]) ? '\u00A0' : ' ';
        space = true;
      } else if (ch !== '\u00AD' && ch !== '\u2060' && ch !== '\uFEFF') {
        // soft hyphens and word joiners are dropped: troika would draw a gap for them
        out += ch;
        space = false;
      }
    }
    map[raw.length] = out.length;
    const trimmedEnd = out.replace(/[\s]+$/, '');
    if (trimmedEnd.trim().length) {
      cur.text = trimmedEnd;
      cur.italics = cur.italics
        .map(([s, e]) => [map[s], Math.min(map[e], trimmedEnd.length)])
        .filter(([s, e]) => e > s);
      blocks.push(cur);
    }
    cur = null;
  };

  const walk = (node, ctx) => {
    for (let n = node.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) {
        if (!cur) {
          if (!n.nodeValue.trim()) continue;
          open('para', { quote: ctx.quote });
        }
        cur.text += n.nodeValue;
        continue;
      }
      if (n.nodeType !== 1) continue;
      const tag = local(n);
      if (SKIP.has(tag) || tag === 'figcaption') continue;
      // captions of images we don't show (Project Gutenberg leaves them in headings and text)
      if (/(^|\s)caption(\s|$)/.test(n.getAttribute('class') || '')) continue;
      const type = epubType(n);
      if (/noteref|pagebreak/.test(type) || n.getAttribute('role') === 'doc-noteref' || n.getAttribute('role') === 'doc-pagebreak') continue;
      if (n.getAttribute('hidden') != null || /display:\s*none/.test(n.getAttribute('style') || '')) continue;

      if (HEADING.test(tag)) {
        close();
        open('heading', { level: Number(tag[1]) });
        walk(n, { ...ctx, italic: false });
        close();
      } else if ((tag === 'hgroup' || tag === 'header') && n.querySelector('h1,h2,h3,h4,h5,h6')) {
        // a heading group becomes a single heading line ("Chapter I: The Arrival")
        close();
        open('heading', { level: Number(n.querySelector('h1,h2,h3,h4,h5,h6').localName[1]) });
        for (let c = n.firstElementChild; c; c = c.nextElementSibling) {
          if (SKIP.has(local(c)) || !c.textContent.trim()) continue;
          if (cur.text.trim()) cur.text = cur.text.trimEnd() + (isRoman(cur.text.trim()) ? '\u2002' : ': ');
          walkInline(c, ctx);
        }
        close();
      } else if (tag === 'hr') {
        close();
        blocks.push({ kind: 'break', text: '', italics: [] });
      } else if (tag === 'br') {
        if (cur) cur.text += BR;
      } else if (BLOCK.has(tag) || /^(section|article|aside|header|footer|hgroup|main|body|ul|ol|dl|table|tbody|thead|figure)$/.test(tag)) {
        close();
        walk(n, { ...ctx, quote: ctx.quote || tag === 'blockquote' });
        close();
      } else {
        walkInline(n, ctx);
      }
    }
  };

  const walkInline = (n, ctx) => {
    const tag = local(n);
    const italic = ITALIC.has(tag) || /font-style:\s*italic/.test(n.getAttribute('style') || '');
    if (!cur) open('para', { quote: ctx.quote });
    const start = cur.text.length;
    walk(n, { ...ctx, italic: ctx.italic || italic });
    if (italic && !ctx.italic && cur) cur.italics.push([start, cur.text.length]);
  };

  walk(body, { quote: false, italic: false });
  close();
  return blocks;
}

function isRoman(s) {
  return /^[ivxlcdm]+\.?$/i.test(s) || /^\d+\.?$/.test(s);
}

// Groups the blocks of every spine item into sections, starting a new one at each heading.
function buildSections(files) {
  const sections = [];
  let sec = null;
  const start = (fileIndex, bodymatter) => {
    sec = { title: '', heading: '', blocks: [], fileIndex, bodymatter };
    sections.push(sec);
  };
  files.forEach(({ blocks, bodymatter }, fileIndex) => {
    // A file that doesn't open with a heading continues the section before it: some books
    // (Project Gutenberg's among them) split their files by size, mid-chapter.
    if (sec && blocks[0]?.kind !== 'heading') sec.bodymatter ||= bodymatter;
    else sec = null;
    for (const b of blocks) {
      if (b.kind === 'heading') {
        const startsNew = !sec || sec.blocks.length > 0 || (sec.heading && b.level <= 3);
        if (startsNew) start(fileIndex, bodymatter);
        if (!sec.heading) {
          const h = b.text.replace(/\s+/g, ' ').trim();
          sec.heading = isRoman(h) ? `Chapter ${h.replace(/\.$/, '')}` : h;
        } else {
          // a subtitle under the heading becomes the first line of text
          sec.blocks.push({ kind: 'para', text: b.text, italics: [[0, b.text.length]], noIndent: true });
        }
        continue;
      }
      if (!sec) start(fileIndex, bodymatter);
      sec.blocks.push(b);
    }
  });

  return sections
    .filter((s) => s.blocks.length || s.heading)
    .map((s) => {
      // one string per section, paragraphs separated by newlines, with indents and italic ranges
      let text = '';
      const italics = [];
      let prev = null;
      for (const b of s.blocks) {
        if (text) text += '\n';
        if (b.kind === 'break') {
          prev = b;
          continue; // an empty line
        }
        // a quoted block (a letter, a verse) gets an empty line before and after it, since troika can't indent a whole block
        if (prev && prev.kind === 'para' && !!prev.quote !== !!b.quote) text += '\n';
        const indent = prev && prev.kind === 'para' && !b.quote && !prev.quote && !b.noIndent ? INDENT : '';
        const at = text.length + indent.length;
        text += indent + b.text;
        for (const [a, e] of b.italics) italics.push([at + a, at + e]);
        prev = b;
      }
      return { title: s.heading, heading: s.heading, text, italics, bodymatter: s.bodymatter, fileIndex: s.fileIndex, words: text.split(/\s+/).length };
    });
}

// The section a website-reader position points into: an EPUB CFI (epubcfi(/6/14[chapter-6]!/4/...)) or a
// spine href (text/chapter-6.xhtml). Chapter precision only: the first section of that spine item.
function sectionOfCfi(cfi) {
  if (!cfi) return -1;
  const m = /^epubcfi\(\/6\/(\d+)(?:\[([^\]]*)\])?/.exec(cfi);
  if (m) {
    const byId = m[2] ? this.sections.findIndex((s) => s.idref === m[2]) : -1;
    return byId >= 0 ? byId : this.sections.findIndex((s) => s.spineIndex === Number(m[1]) / 2 - 1);
  }
  const href = decodeURIComponent(cfi.split('#')[0]);
  return this.sections.findIndex((s) => s.spineHref === href || href.endsWith('/' + s.spineHref));
}

export async function loadEpub(source) {
  const data = source instanceof Blob ? await source.arrayBuffer() : source;
  const zip = await JSZip.loadAsync(data);
  const read = async (path) => {
    const f = zip.file(path) || zip.file(Object.keys(zip.files).find((k) => k.toLowerCase() === path.toLowerCase()) || '');
    if (!f) throw new Error(`Missing ${path} in the epub`);
    return f.async('string');
  };

  if (zip.file('META-INF/encryption.xml')) {
    const enc = await read('META-INF/encryption.xml');
    // Font obfuscation is fine; anything else means DRM.
    if (/EncryptedData/.test(enc) && !/http:\/\/www\.idpf\.org\/2008\/embedding|http:\/\/ns\.adobe\.com\/pdf\/enc#RC/.test(enc.replace(/<CipherReference[^>]*URI="[^"]*\.(otf|ttf|woff2?)"/g, ''))) {
      throw new Error('This epub is DRM-protected and cannot be opened');
    }
  }

  const container = parseXml(await read('META-INF/container.xml'), 'application/xml');
  const opfPath = container.getElementsByTagNameNS('*', 'rootfile')[0]?.getAttribute('full-path');
  if (!opfPath) throw new Error('No package file in the epub');
  const opf = parseXml(await read(opfPath), 'application/xml');

  const manifest = new Map();
  for (const item of opf.getElementsByTagNameNS('*', 'item')) {
    manifest.set(item.getAttribute('id'), {
      href: resolve(opfPath, item.getAttribute('href')),
      type: item.getAttribute('media-type') || '',
      props: item.getAttribute('properties') || '',
    });
  }
  // spineIndex counts every itemref, as epub.js and EPUB CFIs do (/6/<2 * (index + 1)>)
  const spine = [...opf.getElementsByTagNameNS('*', 'itemref')]
    .map((r, spineIndex) => ({ r, spineIndex, idref: r.getAttribute('idref'), m: manifest.get(r.getAttribute('idref')) }))
    .filter(({ r, m }) => r.getAttribute('linear') !== 'no' && m && XHTML_TYPES.test(m.type) && !/\bnav\b/.test(m.props))
    .map(({ spineIndex, idref, m }) => ({ ...m, spineIndex, idref }));
  const opfDir = dirOf(opfPath);

  const files = [];
  for (const item of spine) {
    const doc = parseXml(await read(item.href), item.type.includes('html') && !item.type.includes('xhtml') ? 'text/html' : 'application/xhtml+xml');
    const body = doc.getElementsByTagNameNS('*', 'body')[0] || doc.body;
    if (!body) continue;
    const types = [epubType(body), ...[...body.querySelectorAll('section,article')].slice(0, 3).map(epubType)].join(' ');
    const bodymatter = /bodymatter|chapter|part\b/.test(types);
    // spineHref: the file's path relative to the package, as epub.js names spine items (the website's
    // reader saves one of these as its position when it has no exact CFI)
    const spineHref = item.href.startsWith(opfDir) ? item.href.slice(opfDir.length) : item.href;
    files.push({ href: item.href, spineHref, spineIndex: item.spineIndex, idref: item.idref, blocks: extractBlocks(body), bodymatter });
  }

  const sections = buildSections(files);
  if (!sections.length) throw new Error('No readable text in this epub');
  for (const sec of sections) {
    const f = files[sec.fileIndex];
    Object.assign(sec, { spineHref: f.spineHref, spineIndex: f.spineIndex, idref: f.idref });
  }

  // Where to open a new book: the first body-matter section, else the first "Chapter" heading.
  let start = sections.findIndex((s) => s.bodymatter);
  if (start < 0) start = sections.findIndex((s) => /^(chapter|part|book)\b/i.test(s.heading));
  if (start < 0) start = 0;

  return {
    sectionOfCfi,
    title: firstText(opf, 'title') || 'Untitled',
    author: firstText(opf, 'creator'),
    sections,
    start,
    chars: sections.reduce((n, s) => n + s.text.length, 0),
  };
}
