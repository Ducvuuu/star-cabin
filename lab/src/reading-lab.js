// Star Cabin reading test.
// Adds a real open book on the coffee table, using the room's own scene and lights.
// Left page: SDF text (troika). Right page: the same passage drawn into a 2K canvas texture.
// Use it (E on desktop, grip in VR) to pick it up; use again to step through sizes and put it back.

import * as THREE from 'three';
import { Text } from 'troika-three-text';

const FONT_URL = new URL('./literata-400.woff', import.meta.url).href;

// Physical sizes in metres
const PAGE_W = 0.16;
const PAGE_H = 0.23;
const MARGIN = { top: 0.024, bottom: 0.03, inner: 0.02, outer: 0.017 };
const TEXT_W = PAGE_W - MARGIN.inner - MARGIN.outer;
const TEXT_H = PAGE_H - MARGIN.top - MARGIN.bottom - 0.012; // room for the running head
const LINE = 1.42;
const SPINE_ANGLE = THREE.MathUtils.degToRad(7);

const SIZES = [
  { key: 'small', label: 'Small', pt: 12, em: 0.0042 },
  { key: 'medium', label: 'Medium', pt: 15, em: 0.0053 },
  { key: 'large', label: 'Large', pt: 18, em: 0.0064 },
];

const PAPER = new THREE.Color('#f1e7d3');
const INK = new THREE.Color('#2b211a');
const COVER = new THREE.Color('#5a1f1b');

const NB = '\u00A0\u00A0\u00A0\u00A0';
const PASSAGE = [
  'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
  NB + 'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
  NB + '\u201CMy dear Mr. Bennet,\u201D said his lady to him one day, \u201Chave you heard that Netherfield Park is let at last?\u201D',
  NB + 'Mr. Bennet replied that he had not.',
  NB + '\u201CBut it is,\u201D returned she; \u201Cfor Mrs. Long has just been here, and she told me all about it.\u201D',
  NB + 'Mr. Bennet made no answer.',
  NB + '\u201CDo you not want to know who has taken it?\u201D cried his wife impatiently.',
  NB + '\u201CYou want to tell me, and I have no objection to hearing it.\u201D',
  NB + 'This was invitation enough.',
  NB + '\u201CWhy, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it, that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.\u201D',
  NB + '\u201CWhat is his name?\u201D',
  NB + '\u201CBingley.\u201D',
];

const state = {
  size: 1,
  held: false,
  floor: true,
  bookLight: false,
  heldStep: 0,
};

function waitForRoom() {
  return new Promise((resolve) => {
    const check = () => (window.__room ? resolve(window.__room) : setTimeout(check, 250));
    check();
  });
}

async function loadFont() {
  const face = new FontFace('LabLiterata', `url(${FONT_URL})`);
  await face.load();
  document.fonts.add(face);
}

// ---------- paper textures ----------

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
  return c;
}

function wrapLines(ctx, paragraphs, maxW) {
  const lines = [];
  for (const p of paragraphs) {
    const words = p.split(' ').filter((w, i) => w.length || i === 0);
    let line = [];
    for (const w of words) {
      const trial = [...line, w].join(' ');
      if (ctx.measureText(trial).width > maxW && line.length) {
        lines.push({ words: line, last: false });
        line = [w];
      } else line.push(w);
    }
    if (line.length) lines.push({ words: line, last: true });
  }
  return lines;
}

function drawJustified(ctx, line, x, y, maxW) {
  if (line.last || line.words.length === 1) {
    ctx.fillText(line.words.join(' '), x, y);
    return;
  }
  const wordsW = line.words.reduce((s, w) => s + ctx.measureText(w).width, 0);
  const gap = (maxW - wordsW) / (line.words.length - 1);
  let cx = x;
  for (const w of line.words) {
    ctx.fillText(w, cx, y);
    cx += ctx.measureText(w).width + gap;
  }
}

function canvasPage(size, maxAniso) {
  const PX = 2048 / PAGE_W; // pixels per metre
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = Math.round(PAGE_H * PX);
  const g = c.getContext('2d');
  g.drawImage(gutterCanvas(true), 0, 0, c.width, c.height);

  const ink = '#' + INK.getHexString();
  g.fillStyle = ink;
  g.textBaseline = 'alphabetic';

  // running head
  g.font = `${0.0027 * PX}px LabLiterata`;
  g.textAlign = 'center';
  g.globalAlpha = 0.7;
  if ('letterSpacing' in g) g.letterSpacing = `${0.0027 * PX * 0.18}px`;
  g.fillText('CHAPTER I', (MARGIN.inner + TEXT_W / 2) * PX, (MARGIN.top - 0.006) * PX);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.globalAlpha = 1;

  // body
  const emPx = size.em * PX;
  g.font = `${emPx}px LabLiterata`;
  g.textAlign = 'left';
  const lines = wrapLines(g, PASSAGE, TEXT_W * PX);
  const maxLines = Math.floor(TEXT_H / (size.em * LINE));
  const top = (MARGIN.top + 0.012) * PX;
  const lh = emPx * LINE;
  // baseline sits about 0.78em into a line box with this line height
  for (let i = 0; i < Math.min(lines.length, maxLines); i++) {
    drawJustified(g, lines[i], MARGIN.inner * PX, top + i * lh + emPx * 0.97, TEXT_W * PX);
  }

  // footer
  g.font = `${0.0029 * PX}px LabLiterata`;
  g.textAlign = 'center';
  g.globalAlpha = 0.75;
  g.fillText('2', (MARGIN.inner + TEXT_W / 2) * PX, (PAGE_H - MARGIN.bottom + 0.012) * PX);
  g.globalAlpha = 0.45;
  g.font = `${0.0024 * PX}px LabLiterata`;
  g.fillText(`Canvas 2K texture \u00B7 ${size.label} (${size.pt} pt)`, (MARGIN.inner + TEXT_W / 2) * PX, (PAGE_H - MARGIN.bottom + 0.019) * PX);
  g.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

// ---------- building the book ----------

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

function buildBook(R) {
  const maxAniso = R.renderer.capabilities.getMaxAnisotropy?.() ?? 8;
  const book = new THREE.Group();
  book.name = 'ReadingLab_Book';

  // cover boards, lying behind both pages
  const coverMat = new THREE.MeshStandardMaterial({ color: COVER, roughness: 0.7 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e6d9bf'), roughness: 0.95 });

  const left = new THREE.Group();
  const right = new THREE.Group();
  left.rotation.y = SPINE_ANGLE;
  right.rotation.y = -SPINE_ANGLE;
  book.add(left, right);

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
  book.add(spine);

  // left page: SDF text
  const leftPaper = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), paperMaterial(new THREE.CanvasTexture(gutterCanvas(false))));
  leftPaper.material.map.colorSpace = THREE.SRGBColorSpace;
  leftPaper.position.set(-PAGE_W / 2, 0, 0.0001);
  left.add(leftPaper);

  const head = makeText('PRIDE AND PREJUDICE', {
    fontSize: 0.0027,
    letterSpacing: 0.18,
    anchorX: 'center',
    anchorY: 'alphabetic',
    fillOpacity: 0.7,
  });
  head.position.set(-PAGE_W + MARGIN.outer + TEXT_W / 2, PAGE_H / 2 - (MARGIN.top - 0.006), 0.0004);
  head.sync();
  left.add(head);

  const body = makeText(PASSAGE.join('\n'), {
    maxWidth: TEXT_W,
    lineHeight: LINE,
    textAlign: 'justify',
    whiteSpace: 'normal',
  });
  body.position.set(-PAGE_W + MARGIN.outer, PAGE_H / 2 - MARGIN.top - 0.012, 0.0004);
  left.add(body);

  const folio = makeText('1', { fontSize: 0.0029, anchorX: 'center', anchorY: 'alphabetic', fillOpacity: 0.75 });
  folio.position.set(-PAGE_W + MARGIN.outer + TEXT_W / 2, -PAGE_H / 2 + MARGIN.bottom - 0.012, 0.0004);
  folio.sync();
  left.add(folio);

  const label = makeText('', { fontSize: 0.0024, anchorX: 'center', anchorY: 'alphabetic', fillOpacity: 0.45 });
  label.position.set(-PAGE_W + MARGIN.outer + TEXT_W / 2, -PAGE_H / 2 + MARGIN.bottom - 0.019, 0.0004);
  left.add(label);

  // right page: canvas texture
  const rightPaper = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W, PAGE_H), paperMaterial(null));
  rightPaper.position.set(PAGE_W / 2, 0, 0.0001);
  right.add(rightPaper);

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
  book.add(lamp);

  const parts = { left, right, leftPaper, rightPaper, body, label, lamp, maxAniso };
  return { book, parts };
}

// ---------- behaviour ----------

function applySize(parts) {
  const size = SIZES[state.size];
  parts.body.fontSize = size.em;
  const lines = Math.floor(TEXT_H / (size.em * LINE));
  parts.body.clipRect = [-0.01, -lines * size.em * LINE, TEXT_W + 0.01, 0.01];
  parts.body.sync();
  const old = parts.rightPaper.material.map;
  const tex = canvasPage(size, parts.maxAniso);
  parts.rightPaper.material.map = tex;
  parts.rightPaper.material.emissiveMap = tex;
  parts.rightPaper.material.needsUpdate = true;
  old?.dispose();
  updateLabel(parts);
}

function updateLabel(parts) {
  const size = SIZES[state.size];
  parts.label.text = `SDF text \u00B7 ${size.label} (${size.pt} pt)`;
  parts.label.sync();
  const hud = document.getElementById('reading-lab-state');
  if (hud) {
    hud.textContent = [
      `Book: ${state.held ? 'in your hands' : 'on the coffee table'}`,
      `Text size: ${size.label} (${size.pt} pt)`,
      `Minimum paper brightness: ${state.floor ? 'on' : 'off'}`,
      `Book light: ${state.bookLight ? 'on' : 'off'}`,
    ].join('\n');
  }
}

function applyLight(parts) {
  // Night floor keeps text readable in dim corners; the book light is a warm boost with a visible lamp.
  const floor = state.floor ? 0.09 : 0;
  const boost = state.bookLight ? 0.32 : 0;
  for (const m of [parts.leftPaper.material, parts.rightPaper.material]) {
    m.emissiveIntensity = floor + boost;
    m.emissive.setRGB(1, state.bookLight ? 0.93 : 1, state.bookLight ? 0.8 : 1);
  }
  parts.lamp.visible = state.bookLight;
  updateLabel(parts);
}

async function main() {
  const R = await waitForRoom();
  await loadFont();
  const { book, parts } = buildBook(R);

  // place it where the room's own open book lies, and hide that prop
  const prop = R.scene.getObjectByName('Open_Book');
  const tablePos = new THREE.Vector3(-1.33, 0.4885, 0.84);
  const tableQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2 + 0.0, 0.314, 0, 'YXZ'));
  if (prop) prop.visible = false;
  book.position.copy(tablePos);
  book.quaternion.copy(tableQuat);
  R.scene.add(book);

  applySize(parts);
  applyLight(parts);

  // held pose follows the head lazily, so small head movements don't shake the text
  const head = new THREE.Vector3();
  const headQ = new THREE.Quaternion();
  const fwd = new THREE.Vector3();
  const up = new THREE.Vector3();
  const targetPos = new THREE.Vector3();
  const targetQuat = new THREE.Quaternion();
  const look = new THREE.Matrix4();
  let last = performance.now();
  let snap = false;

  const hookGeo = new THREE.BufferGeometry();
  hookGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3));
  const hook = new THREE.Mesh(hookGeo, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  hook.frustumCulled = false;
  hook.onBeforeRender = (renderer) => {
    const now = performance.now();
    if (now - last < 2) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (state.held) {
      const cam = renderer.xr.isPresenting ? renderer.xr.getCamera() : R.camera;
      cam.matrixWorld.decompose(head, headQ, fwd);
      fwd.set(0, 0, -1).applyQuaternion(headQ);
      up.set(0, 1, 0).applyQuaternion(headQ);
      targetPos.copy(head).addScaledVector(fwd, 0.4).addScaledVector(up, -0.13);
      look.lookAt(head, targetPos, up);
      targetQuat.setFromRotationMatrix(look);
    } else {
      targetPos.copy(tablePos);
      targetQuat.copy(tableQuat);
    }
    const k = snap ? 1 : 1 - Math.exp(-dt * (state.held ? 5 : 8));
    snap = false;
    book.position.lerp(targetPos, k);
    book.quaternion.slerp(targetQuat, k);
  };
  R.scene.add(hook);

  // Use: pick up, then Large, Small, Medium... and finally put it back
  const hold = (on) => {
    state.held = on;
    updateLabel(parts);
  };
  R.ACTIONS.readingLab = () => {
    if (!state.held) {
      state.heldStep = 0;
      hold(true);
      return;
    }
    state.heldStep++;
    if (state.heldStep >= SIZES.length) {
      hold(false);
      return;
    }
    state.size = (state.size + 1) % SIZES.length;
    applySize(parts);
  };
  R.usables.push({ obj: book, action: 'readingLab' });

  addEventListener('keydown', (e) => {
    if (e.repeat || e.target?.tagName === 'INPUT') return;
    if (e.key === '1' || e.key === '2' || e.key === '3') {
      state.size = Number(e.key) - 1;
      applySize(parts);
    } else if (e.key === 'h' || e.key === 'H') hold(!state.held);
    else if (e.key === 'b' || e.key === 'B') {
      state.bookLight = !state.bookLight;
      applyLight(parts);
    } else if (e.key === 'f' || e.key === 'F') {
      state.floor = !state.floor;
      applyLight(parts);
    }
  });

  window.__readingLab = {
    state,
    book,
    setSize: (i) => {
      state.size = i;
      applySize(parts);
    },
    hold: (on) => {
      hold(on);
      snap = true;
    },
    setLight: ({ floor = state.floor, bookLight = state.bookLight } = {}) => {
      state.floor = floor;
      state.bookLight = bookLight;
      applyLight(parts);
    },
    ready: true,
  };
}

main().catch((e) => console.error('Reading test failed:', e));
