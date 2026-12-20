// Star Cabin reading test.
// A real open book on the coffee table that reads a real epub: the book is unzipped and parsed in the
// browser (src/epub.js), laid out with SDF text (troika) at the chosen size, and paginated into spreads.
// Use it (E on desktop, grip in VR) to pick it up; then turn pages (see README in READING-TEST.md).

import * as THREE from 'three';
import { Text, getTextRenderInfo } from 'troika-three-text';
import { loadEpub } from './epub.js';
import { TABLE_BOOK, shelfBook, placeholderBook } from './shelf.js';
import { libraryEpub, libraryProgress, saveLibraryProgress, onLibraryChange, libraryState, libraryUser, signIn } from './library.js';

const FONT_URL = new URL('./literata-400.woff', import.meta.url).href;
const ITALIC_URL = new URL('./literata-400-italic.woff', import.meta.url).href;

// Physical sizes in metres
const PAGE_W = 0.16;
const PAGE_H = 0.23;
const MARGIN = { top: 0.024, bottom: 0.03, inner: 0.02, outer: 0.017 };
const TEXT_W = PAGE_W - MARGIN.inner - MARGIN.outer;
const TEXT_TOP = PAGE_H / 2 - MARGIN.top - 0.012; // below the running head
const TEXT_H = PAGE_H - MARGIN.top - MARGIN.bottom - 0.012;
const LINE = 1.42;
const HEADING_LINES = 6; // lines a chapter opening gives to its heading
const SPINE_ANGLE = THREE.MathUtils.degToRad(7);

const SIZES = [
  { key: 'small', label: 'Small', pt: 12, em: 0.0042 },
  { key: 'medium', label: 'Medium', pt: 15, em: 0.0053 },
  { key: 'large', label: 'Large', pt: 18, em: 0.0064 },
];

const PAPER = new THREE.Color('#f1e7d3');
const INK = new THREE.Color(0x2b211a);
const COVER = new THREE.Color('#5a1f1b');

const state = {
  size: 1,
  held: false,
  floor: true,
  bookLight: false,
  pickedAt: 0,
  spread: 0,
  status: 'Opening the book…',
};

let book = null; // { title, author, sections, start, key }
let pages = []; // [{ s, line, n, first }]
let layout = null; // per section: { lines, lineStart }
const layoutCache = new Map();
let layoutToken = 0;
let anchor = null; // your place { s, c }: set by turning pages, kept across size changes so they don't drift

function waitForRoom() {
  return new Promise((resolve) => {
    const check = () => (window.__room ? resolve(window.__room) : setTimeout(check, 250));
    check();
  });
}

// ---------- paper ----------

function gutterCanvas(spineOnLeft) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 8;
  const g = c.getContext('2d');
  g.fillStyle = '#' + PAPER.getHexString();
  g.fillRect(0, 0, c.width, c.height);
  const grad = spineOnLeft ? g.createLinearGradient(0, 0, c.width * 0.22, 0) : g.createLinearGradient(c.width, 0, c.width * 0.78, 0);
  grad.addColorStop(0, 'rgba(70,45,25,0.38)');
  grad.addColorStop(0.35, 'rgba(70,45,25,0.12)');
  grad.addColorStop(1, 'rgba(70,45,25,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function paperMaterial(map) {
  return new THREE.MeshStandardMaterial({
    map,
    emissiveMap: map,
    emissive: new THREE.Color(1, 1, 1),
    emissiveIntensity: 0,
    roughness: 0.92,
    metalness: 0,
  });
}

// ---------- text ----------

function makeText(str, opts) {
  const t = new Text();
  t.text = str;
  t.font = FONT_URL;
  t.color = INK;
  t.material = new THREE.MeshStandardMaterial({ color: INK, roughness: 1, metalness: 0 });
  t.anchorX = 'left';
  t.anchorY = 'top';
  t.sdfGlyphSize = 128;
  Object.assign(t, opts);
  return t;
}

// Italic runs use Literata's real italic face (troika's per-range fonts). A fresh object every
// time, because troika rewrites the font URLs inside it.
function styleRanges(section) {
  if (!section.italics.length) return null;
  const r = {};
  for (const [s, e] of section.italics) {
    r[s] = { font: ITALIC_URL };
    if (!(e in r)) r[e] = { font: null };
  }
  return r;
}

const textArgs = (em) => ({
  font: FONT_URL,
  fontSize: em,
  maxWidth: TEXT_W,
  lineHeight: LINE,
  textAlign: 'justify',
  whiteSpace: 'normal',
  overflowWrap: 'break-word',
  anchorX: 'left',
  anchorY: 'top',
  sdfGlyphSize: 128,
});

function typeset(section, em) {
  return new Promise((resolve) => getTextRenderInfo({ ...textArgs(em), text: section.text || ' ', styleRanges: styleRanges(section), includeCaretPositions: true }, resolve));
}

// ---------- layout and pagination ----------

// Cached per book and size (as a promise, so a background warm-up and a request share the work).
function layoutBook(sizeIndex) {
  const key = `${book.key}|${sizeIndex}`;
  if (!layoutCache.has(key)) layoutCache.set(key, computeLayout(sizeIndex));
  return layoutCache.get(key);
}

async function computeLayout(sizeIndex) {
  const em = SIZES[sizeIndex].em;
  const lh = em * LINE;
  const t0 = performance.now();
  const result = [];
  for (const sec of book.sections) {
    const info = await typeset(sec, em);
    const cp = info.caretPositions;
    const n = sec.text.length;
    const bb = info.blockBounds;
    let lines = Math.max(1, Math.round((bb[3] - bb[1]) / lh));
    // first character of every line, from the caret positions
    const lineOfChar = new Int32Array(n);
    let firstBottom = null;
    for (let i = 0; i < n; i++) {
      const bottom = cp[i * 4 + 2];
      if (firstBottom === null && Number.isFinite(bottom)) firstBottom = bottom;
      lineOfChar[i] = Number.isFinite(bottom) && firstBottom !== null ? Math.max(0, Math.round((firstBottom - bottom) / lh)) : i ? lineOfChar[i - 1] : 0;
    }
    if (n) lines = Math.max(lines, lineOfChar[n - 1] + 1);
    const lineStart = new Int32Array(lines).fill(-1);
    for (let i = n - 1; i >= 0; i--) lineStart[lineOfChar[i]] = i;
    for (let l = 0; l < lines; l++) if (lineStart[l] < 0) lineStart[l] = l ? lineStart[l - 1] : 0;
    result.push({ lines, lineStart, lineOfChar });
  }
  return { sections: result, ms: performance.now() - t0 };
}

function paginate(sizeIndex) {
  const lh = SIZES[sizeIndex].em * LINE;
  const perPage = Math.max(4, Math.floor(TEXT_H / lh + 0.001));
  const list = [];
  book.sections.forEach((sec, s) => {
    const total = layout.sections[s].lines;
    const first = sec.heading ? Math.max(2, perPage - HEADING_LINES) : perPage;
    list.push({ s, line: 0, n: Math.min(first, total), first: true });
    for (let line = first; line < total; line += perPage) list.push({ s, line, n: Math.min(perPage, total - line), first: false });
  });
  return list;
}

function pageIndexOf(pos) {
  const lay = layout.sections[pos.s];
  if (!lay) return 0;
  const line = lay.lineOfChar[Math.min(pos.c, lay.lineOfChar.length - 1)] ?? 0;
  let idx = 0;
  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    if (p.s < pos.s) continue;
    if (p.s > pos.s) break;
    if (p.line <= line) idx = i;
  }
  return idx;
}

// Your place: the first character on the left page, or on the right page when that one opens a new
// section (the end of the last chapter on the left isn't what you're reading).
function positionOfSpread(spread) {
  let p = pages[Math.min(pages.length - 1, spread * 2)];
  const q = pages[spread * 2 + 1];
  if (q && q.s !== p.s && q.first) p = q;
  return { s: p.s, c: layout.sections[p.s].lineStart[p.line] ?? 0 };
}

// ---------- building the book ----------

function buildPageSide(group, xLeft) {
  const body = makeText('', { ...textArgs(SIZES[state.size].em) });
  body.position.set(xLeft, TEXT_TOP, 0.0004);
  const heading = makeText('', {
    fontSize: 0.0085,
    maxWidth: TEXT_W,
    textAlign: 'center',
    anchorX: 'center',
    anchorY: 'top',
    lineHeight: 1.25,
  });
  heading.position.set(xLeft + TEXT_W / 2, TEXT_TOP - 0.022, 0.0004);
  const head = makeText('', { fontSize: 0.0027, letterSpacing: 0.18, anchorX: 'center', anchorY: 'alphabetic', fillOpacity: 0.7, maxWidth: TEXT_W, whiteSpace: 'nowrap' });
  head.position.set(xLeft + TEXT_W / 2, PAGE_H / 2 - (MARGIN.top - 0.006), 0.0004);
  const folio = makeText('', { fontSize: 0.0029, anchorX: 'center', anchorY: 'alphabetic', fillOpacity: 0.75 });
  folio.position.set(xLeft + TEXT_W / 2, -PAGE_H / 2 + MARGIN.bottom - 0.012, 0.0004);
  group.add(body, heading, head, folio);
  return { body, heading, head, folio, key: '', ready: false, page: null, xLeft };
}

function buildBook(R) {
  const group = new THREE.Group();
  group.name = 'ReadingLab_Book';

  const coverMat = new THREE.MeshStandardMaterial({ color: COVER, roughness: 0.7 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e6d9bf'), roughness: 0.95 });

  const left = new THREE.Group();
  const right = new THREE.Group();
  left.rotation.y = SPINE_ANGLE;
  right.rotation.y = -SPINE_ANGLE;
  group.add(left, right);

  for (const [side, sign] of [[left, -1], [right, 1]]) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W, PAGE_H, 0.012), edgeMat);
    block.position.set((sign * PAGE_W) / 2, 0, -0.0062);
    const board = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W + 0.006, PAGE_H + 0.012, 0.003), coverMat);
    board.position.set(sign * (PAGE_W / 2 + 0.003), 0, -0.0138);
    side.add(block, board);
  }
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, PAGE_H + 0.012, 16, 1, true, Math.PI / 2, Math.PI), coverMat);
  spine.position.set(0, 0, -0.012);
  spine.rotation.y = Math.PI;
  group.add(spine);

  const leftPaper = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), paperMaterial(gutterCanvas(false)));
  leftPaper.position.set(-PAGE_W / 2, 0, 0.0001);
  left.add(leftPaper);
  const rightPaper = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), paperMaterial(gutterCanvas(true)));
  rightPaper.position.set(PAGE_W / 2, 0, 0.0001);
  right.add(rightPaper);

  const sides = [buildPageSide(left, -PAGE_W + MARGIN.outer), buildPageSide(right, MARGIN.inner)];

  // clip-on book light (visible only when switched on)
  const lamp = new THREE.Group();
  const brass = new THREE.MeshStandardMaterial({ color: new THREE.Color('#8a6a32'), roughness: 0.35, metalness: 0.9 });
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.09, 8), brass);
  arm.position.set(0, 0.045, 0.02);
  arm.rotation.x = 0.45;
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.016, 16, 1, true), brass);
  shade.position.set(0, 0.088, 0.042);
  shade.rotation.x = Math.PI * 0.72;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.0045, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff1d0') }));
  bulb.position.set(0, 0.085, 0.045);
  lamp.add(arm, shade, bulb);
  lamp.position.set(0, PAGE_H / 2 + 0.002, 0);
  lamp.visible = false;
  group.add(lamp);

  return { group, parts: { leftPaper, rightPaper, sides, lamp, coverMat } };
}

// ---------- showing pages ----------

function placeBody(side) {
  const page = side.page;
  const sec = book.sections[page.s];
  const lh = SIZES[state.size].em * LINE;
  const drop = page.first && sec.heading ? HEADING_LINES * lh : 0;
  side.body.position.y = TEXT_TOP - drop + page.line * lh;
  side.body.clipRect = [-0.01, -(page.line + page.n) * lh - 0.0002, TEXT_W + 0.01, -page.line * lh + 0.0002];
  side.body.visible = page.n > 0;
}

function showPage(side, pageIndex) {
  const page = pages[pageIndex];
  const { body, heading, head, folio } = side;
  if (!page) {
    body.visible = heading.visible = head.visible = folio.visible = false;
    return;
  }
  const sec = book.sections[page.s];
  const size = SIZES[state.size];
  const key = `${book.key}|${page.s}|${state.size}`;

  // The page shows its section's Text shifted and clipped to its lines. Only once that Text holds
  // this section: a new section is typeset first (troika's worker, maybe fetching fallback fonts),
  // and until then the side shows nothing rather than the previous section's text.
  side.page = page;
  if (side.key !== key) {
    side.key = key;
    side.ready = false;
    body.visible = false;
    body.text = sec.text || ' ';
    body.fontSize = size.em;
    body.styleRanges = styleRanges(sec);
    body.sync(() => {
      if (side.key !== key) return; // a later page asked for another section meanwhile
      side.ready = true;
      placeBody(side);
    });
  } else if (side.ready) placeBody(side);

  heading.visible = page.first && !!sec.heading;
  if (heading.visible) {
    heading.text = sec.heading;
    heading.fontSize = Math.max(0.0068, size.em * 1.55);
    heading.sync();
  }
  const isLeft = side.xLeft < 0;
  head.visible = !page.first;
  head.text = (isLeft ? book.title : sec.title || book.title).toUpperCase();
  head.sync();
  folio.visible = true;
  folio.text = String(pageIndex + 1);
  folio.sync();
}

function render(parts) {
  if (!book || !pages.length) return;
  state.spread = Math.max(0, Math.min(state.spread, Math.ceil(pages.length / 2) - 1));
  showPage(parts.sides[0], state.spread * 2);
  showPage(parts.sides[1], state.spread * 2 + 1);
  updateHud();
}

// ---------- HUD and saving your place ----------

function saveKey() {
  return `readingLab:pos:${book.key}`;
}

// Your place is saved on every page turn and size change: at once on this device (localStorage), and to
// the book's library record a moment later (onPlaceSaved, set up in main), so other devices and the
// website's reader pick it up.
let onPlaceSaved = null;

// remote: also to the library (not when a book has only just opened: that would replace the website
// reader's exact place with a chapter start)
function savePlace(remote = true) {
  if (!book || !pages.length || book.placeholder || !anchor) return;
  const place = { ...anchor, size: state.size, at: Date.now() };
  try {
    localStorage.setItem(saveKey(), JSON.stringify(place));
  } catch {}
  if (remote) onPlaceSaved?.(book, place);
}

function loadPlace() {
  try {
    const v = JSON.parse(localStorage.getItem(saveKey()) || 'null');
    if (v && Number.isInteger(v.s) && v.s < book.sections.length) return v;
  } catch {}
  return null;
}

function updateHud() {
  const hud = document.getElementById('reading-lab-state');
  if (!hud) return;
  const lines = [];
  if (book && !book.placeholder) {
    let where = '';
    if (pages.length) {
      const p = pages[state.spread * 2];
      const q = pages[state.spread * 2 + 1];
      const sec = q && q.s !== p.s && q.first ? book.sections[q.s] : book.sections[p.s];
      where = `: ${sec.heading || 'untitled section'}, page ${state.spread * 2 + 1} of ${pages.length}`;
    }
    lines.push(`${book.title}${where}`);
  }
  if (state.status) lines.push(state.status);
  else if (state.saveNote && book && !book.placeholder) lines.push(state.saveNote);
  hud.textContent = lines.join('\n');
}

function applyLight(parts) {
  const floor = state.floor ? 0.09 : 0;
  const boost = state.bookLight ? 0.32 : 0;
  for (const m of [parts.leftPaper.material, parts.rightPaper.material]) {
    m.emissiveIntensity = floor + boost;
    m.emissive.setRGB(1, state.bookLight ? 0.93 : 1, state.bookLight ? 0.8 : 1);
  }
  parts.lamp.visible = state.bookLight;
  updateHud();
}

// ---------- main ----------

async function main() {
  const R = await waitForRoom();
  const { group, parts } = buildBook(R);

  const prop = R.scene.getObjectByName('Open_Book');
  const tablePos = new THREE.Vector3(-1.33, 0.4885, 0.84);
  const tableQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0.314, 0, 'YXZ'));
  if (prop) prop.visible = false;
  group.position.copy(tablePos);
  group.quaternion.copy(tableQuat);
  R.scene.add(group);
  applyLight(parts);

  // --- book loading, layout and turning
  const relayout = async (pos) => {
    const token = ++layoutToken;
    state.status = 'Laying out the pages…';
    updateHud();
    const lay = await layoutBook(state.size);
    if (token !== layoutToken) return;
    layout = lay;
    pages = paginate(state.size);
    anchor = pos;
    state.spread = Math.floor(pageIndexOf(pos) / 2);
    state.status = '';
    render(parts);
    savePlace(false);
    // lay out the other sizes in the background, so changing size later is instant
    const b = book;
    for (let i = 0; i < SIZES.length; i++) if (book === b) await layoutBook(i);
  };

  // --- progress to the library: a moment after the last change, and right away when the book is put
  // away, switched or the page is hidden
  let pending = null; // { book, place }
  let saveTimer = 0;
  const flush = async (opts) => {
    clearTimeout(saveTimer);
    const job = pending;
    pending = null;
    if (!job || !job.book.libraryId || !libraryUser()) return;
    const { book: b, place } = job;
    const sec = b.sections[place.s];
    const before = b.sections.slice(0, place.s).reduce((n, x) => n + x.text.length, 0) + place.c;
    try {
      await saveLibraryProgress(b.libraryId, {
        percentage: Math.min(100, Math.floor((before / b.chars) * 100)),
        currentChapter: sec.heading || '',
        currentCfi: sec.spineHref || '',
        cabin: place,
      }, opts);
      state.saveNote = `Place saved at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } catch (e) {
      console.warn('Reading test: progress not saved to the library', e);
      state.saveNote = 'Progress saved on this device only (the library could not be reached)';
    }
    updateHud();
  };
  onPlaceSaved = (b, place) => {
    if (!b.libraryId) return;
    if (pending && pending.book !== b) flush();
    pending = { book: b, place };
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 2500);
  };
  addEventListener('visibilitychange', () => document.hidden && flush({ keepalive: true }));
  addEventListener('pagehide', () => flush({ keepalive: true }));

  // Where to open a library book: the newest of this device's place, the cabin's place saved on the
  // record (another device), and the website reader's place (its chapter: the cabin can't follow a CFI
  // inside a chapter).
  const startPlace = async (b) => {
    const local = loadPlace();
    let best = local ? { ...local, at: local.at || 0 } : null;
    if (b.libraryId && libraryUser()) {
      try {
        const r = await libraryProgress(b.libraryId);
        const cabin = r.cabin && Number.isInteger(r.cabin.s) && r.cabin.s < b.sections.length ? r.cabin : null;
        if (cabin && (!best || cabin.at > best.at)) best = cabin;
        const websiteAt = r.lastRead || 0;
        if (r.currentCfi && websiteAt > (cabin?.at || 0) + 10000 && websiteAt > (best?.at || 0)) {
          const s = b.sectionOfCfi(r.currentCfi);
          if (s >= 0) best = { s, c: 0, size: best?.size, at: websiteAt };
        }
      } catch (e) {
        console.warn('Reading test: could not read progress from the library', e);
      }
    }
    return best;
  };

  // source: a library entry ({ title, author, library }), a URL or ArrayBuffer/Blob of an epub, or a
  // book that is already parsed
  const parsed = new Map(); // library id or URL -> parsed book, so switching between books doesn't parse again
  let openToken = 0;
  const open = async (source, name) => {
    const token = ++openToken;
    state.status = `Opening ${name || 'the book'}…`;
    updateHud();
    flush();
    try {
      let b = null;
      const entry = source && typeof source === 'object' && 'library' in source ? source : null;
      if (entry) {
        if (!entry.library) b = placeholderBook(entry, 'no-book');
        else if (libraryState() !== 'signed-in') b = placeholderBook(entry, 'signed-out');
        else b = parsed.get(entry.library);
        if (!b) {
          const t0 = performance.now();
          b = await loadEpub(await libraryEpub(entry.library));
          b.libraryId = entry.library;
          b.key = `library:${entry.library}`;
          b.parseMs = performance.now() - t0;
          parsed.set(entry.library, b);
        }
      } else {
        b = typeof source === 'string' ? parsed.get(source) : source?.sections ? source : null;
        if (!b) {
          const data = typeof source === 'string' ? await fetch(source).then((r) => {
            if (!r.ok) throw new Error(`Could not download the epub (${r.status})`);
            return r.arrayBuffer();
          }) : source;
          const t0 = performance.now();
          b = await loadEpub(data);
          b.key = `${b.title}|${b.author}|${b.chars}`;
          b.parseMs = performance.now() - t0;
          if (typeof source === 'string') parsed.set(source, b);
        }
      }
      if (token !== openToken) return;
      book = b;
      book.entry = entry;
      pages = []; // the old book's pages mean nothing for this one (until the layout below)
      layout = null;
      state.saveNote = '';
      const saved = await startPlace(b);
      if (token !== openToken) return;
      if (saved && SIZES[saved.size]) state.size = saved.size;
      await relayout(saved ? { s: saved.s, c: saved.c } : { s: book.start, c: 0 });
    } catch (e) {
      console.error('Reading test: could not open the book', e);
      if (token !== openToken) return;
      const entry = source && typeof source === 'object' && 'library' in source ? source : null;
      if (entry) return open(placeholderBook({ ...entry, error: e.message }, 'error'), name);
      state.status = `Could not open the book: ${e.message}`;
      updateHud();
    }
  };

  const turn = (dir) => {
    if (!pages.length) return;
    const before = state.spread;
    state.spread += dir;
    render(parts);
    if (state.spread !== before) {
      anchor = positionOfSpread(state.spread);
      savePlace();
    }
  };

  const setSize = (i) => {
    if (!book) return;
    const pos = anchor || { s: book.start, c: 0 };
    state.size = (i + SIZES.length) % SIZES.length;
    relayout(pos);
  };

  // --- the book is a thing in the room, held and thrown like the cabin's other objects (its pull system,
  // window.__room.pull). Grab it (grip and pull back in VR, F on desktop) and it comes to your hand and
  // goes where you take it; let go and it stays there, still, open for reading; throw it, or let go of it
  // near where it lives, and it flies home (a shelf book closes first). E or H on desktop brings it in
  // front of you; H sends it home.
  // The coffee-table book is an invisible pull object whose frame is the book's own; a shelf book open
  // in your hands is that shelf book's own pull object, drawn as the open book. Things left floating
  // bob and turn in the pull system, so the open book holds the pose it had when you let go.
  const pull = () => R.pull?.() ?? null;
  const tableBook = { source: TABLE_BOOK, name: TABLE_BOOK.title };
  const TABLE_ID = 'reading-book';
  const THROWN = 1.0; // m/s at letting go (the pull system's own threshold for a throw is 0.8)
  const GRIP_ROT = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.35, 0, 0)); // upright, top leaning away
  const GRIP_PT = new THREE.Vector3(0, -PAGE_H / 2 + 0.015, 0.01); // held by its bottom edge
  let shelf = null; // { item, slug, saved }
  let tableItem = null;
  const heldSince = new Map();
  const _v = new THREE.Vector3();
  const frozen = { on: false, pos: new THREE.Vector3(), quat: new THREE.Quaternion() };
  const shelfMesh = () => R.scene.getObjectByName('Pull_Books');
  const current = () => (shelf ? shelf.item : tableItem);
  const freeze = (it, pos = it.pivot.position, quat = it.pivot.quaternion) => {
    frozen.on = true;
    frozen.pos.copy(pos);
    frozen.quat.copy(quat);
    it.spin.set(0, 0, 0);
  };

  const putAway = () => {
    if (shelf) return closeShelf();
    if (tableItem && tableItem.state !== 'home') pull()?.home(TABLE_ID);
  };

  // letting go: thrown, or near home, it goes home; otherwise it stays where it is
  const onRelease = (it, v) => {
    if (v.length() > THROWN || it.pivot.position.distanceTo(it.home.pos) < 0.3) {
      putAway();
      return true;
    }
    it.state = 'floating';
    it.anchor.copy(it.pivot.position);
    freeze(it);
    return true;
  };

  const registerTable = () => {
    const p = pull();
    if (!p) return null;
    const proxy = new THREE.Mesh(new THREE.BoxGeometry(PAGE_W * 2 + 0.02, PAGE_H + 0.012, 0.03), new THREE.MeshBasicMaterial({ visible: false }));
    proxy.name = 'ReadingLab_BookProxy';
    proxy.position.copy(tablePos);
    proxy.quaternion.copy(tableQuat);
    R.scene.add(proxy);
    proxy.updateMatrixWorld(true);
    const it = p.register([proxy], { id: TABLE_ID, zone: R.zoneOfPoint?.(tablePos) ?? 'always', gripPoint: GRIP_PT, gripRotation: GRIP_ROT, onRelease });
    if (!it) return null;
    // make the pivot's frame the book's own: at home it lies open on the table
    it.pivot.position.copy(tablePos);
    it.pivot.quaternion.copy(tableQuat);
    proxy.position.set(0, 0, 0);
    proxy.quaternion.identity();
    it.home.pos.copy(tablePos);
    it.home.quat.copy(tableQuat);
    it.pivot.updateMatrixWorld(true);
    return it;
  };

  // in front of you, still, pages facing you (desktop E and H, and when a held shelf book opens on desktop)
  const WORLD_UP = new THREE.Vector3(0, 1, 0);
  const headPos = new THREE.Vector3();
  const headQ = new THREE.Quaternion();
  const fwd = new THREE.Vector3();
  const look = new THREE.Matrix4();
  const _q = new THREE.Quaternion();
  const bringOut = () => {
    const p = pull();
    const it = current();
    if (!p || !it) return;
    const cam = R.renderer.xr.isPresenting ? R.renderer.xr.getCamera() : R.camera;
    cam.updateMatrixWorld();
    cam.matrixWorld.decompose(headPos, headQ, fwd);
    fwd.set(0, 0, -1).applyQuaternion(headQ).setY(0);
    if (fwd.lengthSq() < 1e-4) fwd.set(0, 0, -1);
    fwd.normalize();
    _v.copy(headPos).addScaledVector(fwd, 0.42).addScaledVector(WORLD_UP, -0.17);
    look.lookAt(headPos, _v, WORLD_UP);
    _q.setFromRotationMatrix(look);
    p.place(it.id, _v, _q);
    freeze(it, _v, _q);
  };

  const hold = (on) => (on ? bringOut() : putAway());

  // While a book is out, the headset draws your whole view at full resolution: the cabin uses the
  // Quest's strongest fixed foveation (renderer.xr.setFoveation(1)), which blurs the edges of the view,
  // where a book held low tends to sit. three.js applies the change to the running session.
  let foveationBefore = null;
  const sharpReading = (on) => {
    const xr = R.renderer.xr;
    if (on && foveationBefore === null) {
      foveationBefore = xr.getFoveation?.() ?? 1;
      xr.setFoveation(0);
    } else if (!on && foveationBefore !== null) {
      xr.setFoveation(foveationBefore);
      foveationBefore = null;
    }
  };

  // --- shelf books: take one down and bring it up to read, and it opens in your hands
  const openShelf = async (item) => {
    const p = pull();
    const info = shelfBook(item.id) || { slug: item.id, title: item.id, author: '', color: '#5a1f1b' };
    if (shelf) closeShelf();
    // the coffee-table book goes back to the table, quietly, and rests while this one is open
    if (tableItem) {
      p.setActive(TABLE_ID, false);
      tableItem.pivot.position.copy(tableItem.home.pos);
      tableItem.pivot.quaternion.copy(tableItem.home.quat);
    }
    // the shelf book stays in the pull system (you keep holding it), drawn as the open book
    shelf = { item, slug: item.id, saved: { gripRotation: item.gripRotation, gripPoint: item.gripPoint, onRelease: item.onRelease, homeSnap: item.homeSnap } };
    Object.assign(item, { gripRotation: GRIP_ROT.clone(), gripPoint: GRIP_PT.clone(), onRelease, homeSnap: true });
    if (item.state === 'held' || item.state === 'flying') item.holdRel.copy(GRIP_ROT);
    shelfMesh()?.setVisibleAt?.(item.batchIndex, false);
    frozen.on = false;
    parts.coverMat.color.set(info.color);
    if (prop) prop.visible = true; // the room's own open book keeps the coffee table company
    state.fromShelf = info.title;
    await open({ ...info, library: info.library || null }, info.title);
  };

  const closeShelf = () => {
    const p = pull();
    const { item, slug, saved } = shelf;
    shelf = null;
    state.fromShelf = null;
    Object.assign(item, saved);
    // the closed book reappears where the open one was and flies home to its shelf
    shelfMesh()?.setVisibleAt?.(item.batchIndex, true);
    if (item.state !== 'home' && item.state !== 'homing') p.home(slug);
    // and the coffee-table book is back, with its own book
    if (tableItem) p.setActive(TABLE_ID, true);
    frozen.on = false;
    parts.coverMat.color.copy(COVER);
    if (prop) prop.visible = false;
    if (tableBook.source) open(tableBook.source, tableBook.name);
    updateHud();
  };

  // watch for a shelf book held up to read: near your face in VR, or held for a moment on desktop
  const watchShelf = (renderer, now) => {
    const p = pull();
    if (!p) return;
    const vr = renderer.xr.isPresenting;
    const cam = vr ? renderer.xr.getCamera() : R.camera;
    cam.getWorldPosition(headPos);
    for (const it of p.items) {
      if (it.batchIndex === undefined || it.state !== 'held' || !it.active || it === shelf?.item) {
        heldSince.delete(it);
        continue;
      }
      const near = vr ? it.pivot.getWorldPosition(_v).distanceTo(headPos) < 0.45 : true;
      if (!near) {
        heldSince.delete(it);
        continue;
      }
      if (!heldSince.has(it)) heldSince.set(it, now);
      else if (now - heldSince.get(it) > (vr ? 400 : 600)) {
        heldSince.clear();
        openShelf(it);
        return;
      }
    }
  };

  let last = performance.now();

  // --- VR page turning: a quick press of the right grip turns forward, of the left grip back (with the
  // book floating, or with the other hand while you hold it); both grips together change the text size.
  // A press that grabs the book (pull back) or lasts longer than a moment turns nothing.
  const grips = { left: { down: false }, right: { down: false } };
  let pendingUse = 0;
  const pollGrips = (session, now) => {
    let edge = false;
    for (const src of session.inputSources) {
      const g = grips[src.handedness];
      if (!g || !src.gamepad) continue;
      const pressed = !!src.gamepad.buttons[1]?.pressed;
      if (pressed && !g.down) {
        edge = true;
        Object.assign(g, { down: true, t: now, valid: state.held && now - state.pickedAt > 300, chord: false, before: current()?.state });
        const o = grips[src.handedness === 'left' ? 'right' : 'left'];
        if (g.valid && o.down && o.valid && now - o.t < 400) {
          g.chord = o.chord = true;
          setSize(state.size + 1);
        }
      } else if (!pressed && g.down) {
        g.down = false;
        const quick = now - g.t < 350;
        if (g.valid && quick && !g.chord && state.held && current()?.state === g.before) turn(src.handedness === 'left' ? -1 : 1);
      }
    }
    if (edge) pendingUse = 0;
  };

  const GLOW = new THREE.Color(1.0, 0.72, 0.42);
  const hookGeo = new THREE.BufferGeometry();
  hookGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
  const hook = new THREE.Mesh(hookGeo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  hook.frustumCulled = false;
  hook.onBeforeRender = (renderer) => {
    const now = performance.now();
    if (now - last < 2) return;
    last = now;
    if (!tableItem && pull()) tableItem = registerTable();
    const session = renderer.xr.isPresenting ? renderer.xr.getSession() : null;
    if (session) pollGrips(session, now);
    watchShelf(renderer, now);
    // a shelf book sent home by something else (the wrist panel's tidy up) closes
    if (shelf && (shelf.item.state === 'homing' || shelf.item.state === 'home')) closeShelf();
    // a use that no grip explains came from a hand-tracking pinch: turn the page
    if (pendingUse && now - pendingUse > 120) {
      pendingUse = 0;
      if (state.held) turn(1);
    }
    // where the book is: wherever its pull object is (held, flying, going home), or where you left it
    const it = current();
    if (it) {
      if (it.state === 'floating') {
        if (!frozen.on) freeze(it);
        group.position.copy(frozen.pos);
        group.quaternion.copy(frozen.quat);
      } else {
        frozen.on = false;
        group.position.copy(it.pivot.position);
        group.quaternion.copy(it.pivot.quaternion);
      }
      // the same soft glow as the other things when you aim at it
      parts.coverMat.emissive.copy(GLOW).multiplyScalar((it.glowK || 0) * 0.6);
    }
    // out: anywhere but resting on the table
    const out = !!shelf || (!!tableItem && tableItem.state !== 'home');
    if (out !== state.held) {
      state.held = out;
      if (out) state.pickedAt = now;
      sharpReading(out);
      updateHud();
    }
  };
  R.scene.add(hook);

  // The app's own "use" (E on desktop, pinch in VR) on the book: on the table it comes to you (desktop);
  // out, it turns the page. VR grips are handled by pollGrips.
  R.ACTIONS.readingLab = () => {
    if (R.renderer.xr.isPresenting) {
      if (state.held) pendingUse = performance.now();
      return;
    }
    if (!state.held) bringOut();
    else turn(1);
  };
  R.usables.push({ obj: group, action: 'readingLab' });

  // --- desktop keys
  addEventListener('keydown', (e) => {
    if (e.repeat && !/Arrow|Page/.test(e.key)) return;
    if (e.target?.tagName === 'INPUT') return;
    if (e.key === '1' || e.key === '2' || e.key === '3') setSize(Number(e.key) - 1);
    else if (e.key === 'h' || e.key === 'H') hold(!state.held); // H: in front of you, or home
    else if (e.key === 'b' || e.key === 'B') {
      state.bookLight = !state.bookLight;
      applyLight(parts);
    } else if (e.key === 'p' || e.key === 'P') {
      // P: paper brightness (F is the cabin's pull)
      state.floor = !state.floor;
      applyLight(parts);
    } else if (e.key === 'o' || e.key === 'O') fileInput?.click();
    else if (state.held && (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ']')) turn(1);
    else if (state.held && (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === '[')) turn(-1);
  });

  // --- opening your own epub: button, O key, or drop the file on the page
  const fileInput = document.getElementById('reading-lab-file');
  const openFile = (file) => {
    if (!file) return;
    if (shelf) closeShelf();
    tableBook.source = file;
    tableBook.name = file.name;
    open(file, file.name);
  };
  fileInput?.addEventListener('change', () => openFile(fileInput.files[0]));
  document.getElementById('reading-lab-open')?.addEventListener('click', () => fileInput?.click());
  addEventListener('dragover', (e) => e.preventDefault());
  addEventListener('drop', (e) => {
    e.preventDefault();
    openFile([...(e.dataTransfer?.files || [])].find((f) => /\.epub$/i.test(f.name)));
  });

  // --- signing in (shared with the cabin's own sign-in for the memory book)
  const signButton = document.getElementById('reading-lab-signin');
  const signNote = document.getElementById('reading-lab-signin-note');
  signButton?.addEventListener('click', () => signIn().catch((e) => {
    if (signNote) signNote.textContent = `Sign-in failed: ${e.code || e.message}`;
  }));
  onLibraryChange((u) => {
    if (signButton) signButton.hidden = !!u;
    if (signNote) signNote.textContent = u ? `Books from your library (${u.email})` : 'Your books open once you sign in.';
    // reopen what you're reading now that the library can (or can't) be read
    const entry = book?.entry;
    if (entry && (book.placeholder === 'signed-out' ? !!u : !u && entry.library)) open(entry, entry.title);
  });

  window.__readingLab = {
    state,
    openShelf: (slug) => {
      const it = pull()?.item(slug);
      if (it) openShelf(it);
    },
    closeShelf: () => shelf && closeShelf(),
    flush,
    book: group,
    get epub() {
      return book;
    },
    get pages() {
      return pages;
    },
    get layoutMs() {
      return layout?.ms;
    },
    open,
    turn,
    setSize,
    goTo: (s, c = 0) => {
      anchor = { s, c };
      state.spread = Math.floor(pageIndexOf(anchor) / 2);
      render(parts);
      savePlace();
    },
    hold,
    get item() {
      return current();
    },
    setLight: ({ floor = state.floor, bookLight = state.bookLight } = {}) => {
      state.floor = floor;
      state.bookLight = bookLight;
      applyLight(parts);
    },
    ready: true,
  };

  const param = new URLSearchParams(location.search).get('epub');
  if (param) {
    tableBook.source = param;
    tableBook.name = param.split('/').pop();
  }
  await new Promise((resolve) => {
    const stop = onLibraryChange(() => {
      queueMicrotask(() => stop());
      resolve();
    });
  });
  await open(tableBook.source, tableBook.name);
}

main().catch((e) => console.error('Reading test failed:', e));
