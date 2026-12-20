// Your books, from the Personal_Web library (Firebase project personal-web-journal).
//
// The epubs live in Firebase Storage (at the path in each record's fileUrl: library/<uid>/books/<id>.epub,
// or library/books/<id>.epub for older uploads), and each has a record at users/<uid>/library/<id> in Firestore. Both are readable only by you, signed in with Google; nothing
// about the books is in this public site except which library record each book in the cabin uses
// (the ids in shelf.js, chosen by hand: the cabin never adds books from the library by itself).
//
// Sign-in is the cabin's own (vr-home web/src/cloud.js): the same Firebase project and settings, so a
// sign-in from either is shared (Firebase keeps it in this site's IndexedDB). The epub is fetched with
// your ID token, like the memory book's files, and kept in the browser's cache; signing out clears it.
//
// Reading progress is saved to the book's record, as the website's reader does (percentage,
// currentChapter, currentCfi, status, lastRead), plus a `cabin` field with the cabin's exact place.

import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

// not secrets: a web page's Firebase settings are public; the security rules guard the files
const CONFIG = {
  apiKey: 'AIzaSyAp4iRTfJ0jWBX5XcTiBAghdN_iCE0Ix4o',
  authDomain: 'personal-web-journal.firebaseapp.com',
  projectId: 'personal-web-journal',
  appId: '1:980592936593:web:18ffd45ee8756de2e8e130',
};
const BUCKET = 'personal-web-journal.firebasestorage.app';
const DOCS = `https://firestore.googleapis.com/v1/projects/${CONFIG.projectId}/databases/(default)/documents`;
const CACHE = 'star-cabin-books';

const auth = getAuth(initializeApp(CONFIG));
let user = null;
let known = false;
const listeners = new Set();
onAuthStateChanged(auth, (u) => {
  const was = user;
  user = u;
  known = true;
  if (was && !u) caches.delete(CACHE).catch(() => {});
  for (const f of listeners) f(u);
});

export const libraryUser = () => user;
export const libraryState = () => (!known ? 'starting' : user ? 'signed-in' : 'signed-out');
export function onLibraryChange(fn) {
  listeners.add(fn);
  if (known) fn(user);
  return () => listeners.delete(fn);
}

// Call straight from a click: Google's window only opens for one.
export async function signIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (!/popup-closed|cancelled-popup/.test(e.code ?? '')) throw e;
  }
}

async function authed(url, init = {}) {
  if (!user) throw Object.assign(new Error('Sign in to read'), { status: 401 });
  const token = await user.getIdToken();
  const r = await fetch(url, { ...init, headers: { ...(init.headers || {}), Authorization: `${init.firestore ? 'Bearer' : 'Firebase'} ${token}` } });
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${r.statusText}`), { status: r.status });
  return r;
}

// Where the record's epub is in Storage, from its fileUrl: older uploads sit at library/books/<id>.epub,
// newer ones at library/<uid>/books/<id>.epub.
async function epubPath(id) {
  try {
    const r = await authed(`${DOCS}/${docName(id)}?mask.fieldPaths=fileUrl`, { firestore: true });
    const url = (await r.json()).fields?.fileUrl?.stringValue || '';
    const m = /\/o\/([^?]+)/.exec(url);
    if (m) return decodeURIComponent(m[1]);
  } catch (e) {
    console.warn('Reading test: no fileUrl on the library record', id, e);
  }
  return `library/${user?.uid}/books/${id}.epub`;
}

// The epub of library record `id`, as an ArrayBuffer (from the cache when it's there).
export async function libraryEpub(id) {
  const key = `https://books.star-cabin/${id}`;
  try {
    const hit = await (await caches.open(CACHE)).match(key);
    if (hit && user) return hit.arrayBuffer();
  } catch {}
  const path = await epubPath(id);
  const r = await authed(`https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(path)}?alt=media`);
  const buf = await r.arrayBuffer();
  try {
    await (await caches.open(CACHE)).put(key, new Response(buf.slice(0)));
  } catch {}
  return buf;
}

// ---------- reading progress on the record ----------

const docName = (id) => `users/${user.uid}/library/${id}`;

function fromValue(v) {
  if (!v) return undefined;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('timestampValue' in v) return Date.parse(v.timestampValue);
  if ('nullValue' in v) return null;
  if ('mapValue' in v) return Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, fromValue(x)]));
  return undefined;
}

// { title, percentage, currentChapter, currentCfi, lastRead (ms), cabin: { s, c, size, at } }
export async function libraryProgress(id) {
  const mask = ['title', 'percentage', 'currentChapter', 'currentCfi', 'lastRead', 'cabin'].map((f) => `mask.fieldPaths=${f}`).join('&');
  const r = await authed(`${DOCS}/${docName(id)}?${mask}`, { firestore: true });
  const fields = (await r.json()).fields || {};
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, fromValue(v)]));
}

// progress: { percentage, currentChapter, currentCfi, cabin: { s, c, size } }
export async function saveLibraryProgress(id, p, { keepalive = false } = {}) {
  const at = Date.now();
  const str = (v) => ({ stringValue: String(v ?? '') });
  const int = (v) => ({ integerValue: String(Math.round(v)) });
  const write = {
    update: {
      name: `projects/${CONFIG.projectId}/databases/(default)/documents/${docName(id)}`,
      fields: {
        percentage: int(p.percentage),
        currentChapter: str(p.currentChapter),
        currentCfi: str(p.currentCfi),
        status: str(p.percentage >= 99 ? 'finished' : 'reading'),
        cabin: { mapValue: { fields: { s: int(p.cabin.s), c: int(p.cabin.c), size: int(p.cabin.size), at: int(at) } } },
      },
    },
    updateMask: { fieldPaths: ['percentage', 'currentChapter', 'currentCfi', 'status', 'cabin'] },
    currentDocument: { exists: true },
    updateTransforms: [{ fieldPath: 'lastRead', setToServerValue: 'REQUEST_TIME' }],
  };
  await authed(`${DOCS.replace(/\/documents$/, '')}/documents:commit`, {
    firestore: true,
    method: 'POST',
    keepalive,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ writes: [write] }),
  });
  return at;
}
