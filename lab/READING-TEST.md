# Reading test

An experiment in making reading native in Star Cabin: a real open book in the room, lit by the cabin's own lamps, that you can pick up and read in VR. Since round 2 it reads a real epub. This branch is a test bed only. The real feature should be built in `vr-home`, the source this site is built from.

Built on top of the deployed build (`vr-home f57050f`).

- Round 1 (20 December 2026): one built-in passage, SDF text on the left page against a canvas texture on the right, three text sizes, lighting.
- Round 2 (20 December 2026): a real epub, unzipped and parsed in the browser, laid out with SDF text on both pages, paginated per text size, with page turning, real italics, saved place and opening your own epub.
- Round 3 (20 December 2026): the shelf books. Pull one of the 32 special books off the nook's shelves, hold it up, and it opens in your hands as that book; putting it down sends it back to its shelf.
- Round 4 (20 December 2026): every book comes from your Personal_Web library after Google sign-in (no epub is part of this public site any more), the books in the cabin are chosen by hand, and your place is saved to the library as you read.

## How to try it

Since 20 December 2026 the reader is part of the main cabin: `index.html` loads `lab/reading-lab.js` after the app, and the cabin's own panel (top left) has a Books paragraph, the **Sign in to read** button and a line showing the book, your place and when it was last saved. `reading.html` only redirects to the main page (keeping any query, such as `?epub=`), so old links work. The test panel of rounds 1 to 4 (top right) is gone; its desktop extras still work by key (**P** paper brightness, **B** book light, **O** open an epub file).

A rebuild of the site from `vr-home` replaces `index.html` and the app bundle, which would drop both the reader's script tag and the pull patch: carry them over, or better, build the reader into `vr-home`.

- The open book is on the coffee table by the green sofa. It replaces the room's own `Open_Book` prop.
- It reads *Pride and Prejudice* from your library once you sign in (**Sign in to read** in the Reading test panel; the sign-in is shared with the memory book's). Signed out, every book opens on a page asking you to sign in. It opens at Chapter I, or where you left off on any device.
- `?epub=<url>` opens another epub by URL instead (the server must allow cross-origin requests). On desktop, the **Open an epub file** button, the **O** key or dropping a `.epub` on the page opens a local file for the moment; nothing is kept.
- Testing locally needs `http://localhost:5500` (or `127.0.0.1:5500`): the library bucket only allows those origins and `https://ducvuuu.github.io`, and Firebase sign-in only works on authorised domains (localhost is one).
- `?res=1.2` (the app's existing framebuffer scale option, default 0.9) is worth trying in the headset for sharper text.

### Shelf books

The 32 special books in the reading cabin's nook (vr-home `tools/make_book_covers.py`, pulled with the app's pull system) can be read:

- **Take one down** with the pull gesture (VR: point, grip and pull back) or **F** on desktop, which pulls what you look at.
- **Hold it up to read.** In VR, a shelf book held within 45 cm of your eyes for 0.4 s opens; on desktop, one held for 0.6 s opens. The closed book disappears and the open book takes its place in your hands, with boards in that cover's colour, and eases into the reading pose. The room's own `Open_Book` prop returns to the coffee table meanwhile.
- **Read** with the same controls as the coffee-table book (below).
- **Put it down** (**H**, or a long grip): the closed book reappears where the open one was and flies home to its shelf, and the coffee-table book comes back with its own place.

Which books are in the cabin is chosen by hand: `lab/src/shelf.js` names, for the coffee-table book (`TABLE_BOOK`) and for each shelf book that has one, the id of a record in your Personal_Web library. The cabin never adds books from the library by itself. Today:

| In the cabin | Library record |
|---|---|
| Coffee table: *Pride and Prejudice* | `GSk2Y6UUmArIyfr3UZLl` |
| *Meditations* | `JrwRCOCrgVtWUhYxZ17i` |
| *The Republic* | `6eaZtqVlwGYjrBhFzJQr` |
| *Thus Spoke Zarathustra* | `5WSUiI0v44x2OMdcucME` |
| *History of the Peloponnesian War* | `gcnKJGjbr9cgDfGyMlQ4` |
| *The Art of War* | `B0qpKnPluJfcPPAatZYs` |
| *Metamorphoses* | `JUrpkjlY2w7s7XI66Pl5` |
| *Hyperion* | `1777788081633_eso0k4` |
| *A Memory Called Empire* | `1777788356577_8uyaaa` |
| *A Desolation Called Peace* | `1777788406181_udemee` |
| *Babel* | `1778750668653_2k15aa` |

The other 22 shelf books open on a page saying they aren't in the cabin yet. To add one: upload its epub through the website's library, then put the new record's id on that book in `shelf.js`.

The shelf code is `lab/src/shelf.js` (the list, the library ids, cover colours sampled from each cover's spine edge as `make_book_covers.py` does, and the stand-in pages).

**The app had to expose its pull system** for this: the built bundle in this branch (`assets/index-LBiROHaO.js`) is patched to add `pull: () => D6` to `window.__room` (D6 is the minified `pull`). It changes nothing else, but a rebuild from `vr-home` would drop it. When this moves into `vr-home`, add `pull: () => pull` to `window.__room` in `web/src/main.js`, or better, build the reader there and call the pull system directly. Without it, shelf books just stay closed. The lab uses `pull.items` (each shelf book is an item with `batchIndex`, `state`, `pivot`, `home`), `pull.setActive`, `pull.place`, `pull.home`, `pull.item`, and hides and shows the closed book with `setVisibleAt` on the `Pull_Books` batched mesh.

### The book as a thing in the room

Since 20 December 2026 the open book is an object in the cabin's pull system, handled like every other pullable thing:

- **Take it:** aim at it, grip and pull back (VR), or **F** (desktop). It flies to your hand and goes wherever you take it, held upright by its bottom edge, its top leaning a little away. **E** or **H** on desktop brings it in front of you instead.
- **Leave it:** let go (VR), or **Shift+F** (desktop), and it stays exactly there, still and open. The pull system makes floating things bob and turn; the open book keeps the pose it had when you let go. Take it again from anywhere.
- **Put it away:** throw it (letting go at more than 1 m/s), or let go of it within 30 cm of where it lives, or **F** again on desktop (a throw), or **H**. The coffee-table book flies back to the table; a shelf book closes, the closed book reappears where it was and flies home to its shelf. The wrist panel's tidy-up sends it home too.
- **Turn pages in VR:** a quick press (under 0.35 s) of the right grip turns forward, of the left grip back, while the book is out (floating, or held in the other hand). A press that grabs the book or lasts longer turns nothing. Both grips together change the text size. A pinch turns forward with hand tracking.
- **Sharp while out:** whenever a book is out (anywhere but resting on the table), fixed foveation is off so it renders at full resolution (the cabin uses `setFoveation(1)`, which blurs the edges of the view); it's restored when the book is home. `?res=1` is sharper still.

How: the coffee-table book is an invisible box registered with `pull.register` (id `reading-book`, zone `cabin`, a grip point and grip rotation, and an `onRelease` that decides between staying and going home); its pivot's frame is set to the book's own, lying open on the table at home. A shelf book open in your hands stays its own pull item (so you keep holding it); while open it gets the same grip, `onRelease` and snap-home, restored when it closes, and its batched instance is hidden. Each frame the drawn book copies its item's pose (or the frozen pose while floating), and its cover glows like other things when aimed at (`glowK`).

Tested on desktop with the cabin's own keys, stepping its frames: F pulled the table book to the hand and it followed the view; Shift+F left it floating and it didn't move when looking away or walking; F then F threw it and it flew home in about 0.4 s; the same for *Meditations* from the shelf (opened in the hand, floated, thrown: closed and flew home, its settings restored). Simulated VR grips: quick right +1 spread, quick left -1, a long press nothing, grips with the book on the table nothing, both grips the next size. Not yet tried in the headset: how the grip rotation feels, and whether 1 m/s is the right throw.

(Before this, rounds 1 to 4 had the held book ease after your head, and then for a day held it fixed in space where it was first placed.)

### Controls

| | Desktop | VR (controllers) | VR (hands) |
|---|---|---|---|
| Pick up | **E** pointing at the book | Grip pointing at (or near) the book | Pinch pointing at the book |
| Next spread | **E**, **→**, **Page Down** or **]** | Short press of the right grip | Pinch |
| Previous spread | **←**, **Page Up** or **[** | Short press of the left grip | (none yet) |
| Text size | **1 2 3** | Both grips together (cycles) | (none yet) |
| Put down | **H** (also picks up) | Hold either grip for 0.8 s | (none yet) |
| Lighting | **P** minimum paper brightness, **B** book light | (none) | (none) |

The arrow keys only turn pages while the book is held, because the F-35 ride-along uses them too. Paper brightness was on **F** until round 4, which clashed with the cabin's own F (pull what you look at).

A panel at the top right shows the book, where you are (chapter, pages *n–m of N*), the text size and the lighting.

## What it tests

| Question | How the test answers it |
|---|---|
| Is text readable at headset resolution? | Three sizes: Small 12 pt (4.2 mm em), Medium 15 pt (5.3 mm), Large 18 pt (6.4 mm) |
| Which text renderer? | Round 1 compared SDF text with a 2K canvas texture; round 2 uses SDF (troika-three-text) on both pages |
| Can a real epub be read without converting it? | The browser unzips and parses the epub and the cabin lays it out itself |
| How does the room's lighting treat paper? | Pages are lit live by the cabin's lights, with an optional minimum brightness and a clip-on book light |
| How should it be held? | Round 1 to 4: lazy follow (the book eased after your head). Now: a thing you take, leave anywhere and throw home (see below) |

The page is 16 x 23 cm (a hardback), with Literata as the typeface (regular and italic), justified text at 1.42 line height, a gutter shadow near the spine and pages angled 7 degrees up from the spine.

## Findings

### Round 1: sizes, renderer, lighting (desktop render at simulated headset resolution)

The held screenshots in `shots/` were rendered at about 25 pixels per degree, roughly what a Quest 3 resolves. They have no lens blur, so the headset is still the real test. They show the round 1 book (built-in passage, canvas page on the right).

- **Medium reads easily, Small is still readable, Large is comfortable.** Medium is the likely default.
- **SDF text is clearly better.** At the same size, the canvas page is softer and its ink fainter. Round 2 dropped the canvas page for this reason.
- **Night lighting works.** The floor lamp lights the page warmly. With the minimum brightness off it is dimmer but still readable, so the floor can stay subtle.
- **The book light needs another pass.** It brightens the SDF page well but washes out the canvas page, and the lamp itself sits out of view when the book is held.
- **Golden hour and day were not checked.** Their lightmaps never finished loading in the software renderer used for these screenshots.

| Shot | What it shows |
|---|---|
| `shots/table-night.png` | The book on the coffee table at night |
| `shots/held-medium-25ppd.png` | Held, Medium |
| `shots/held-small-25ppd.png` | Held, Small |
| `shots/held-large-25ppd.png` | Held, Large |
| `shots/held-medium-no-floor.png` | Held, without the minimum paper brightness |
| `shots/held-medium-book-light.png` | Held, with the book light on |

### Round 2: a real epub (desktop browser, local server)

Tested with two real epubs of *Pride and Prejudice*: the Standard Ebooks edition (clean EPUB 3, the default book) and Project Gutenberg's ebook #1342 without images (EPUB 2, messy markup: illustration captions inside chapter headings, text files split by size mid-chapter, non-breaking spaces used for layout). Both open at Chapter I and read correctly after the fixes listed under "Parsing".

| | Standard Ebooks | Project Gutenberg |
|---|---|---|
| File | 823 KB, 65 spine items | 609 KB, 17 spine items |
| Unzip and parse | 0.1 to 0.6 s | (not timed separately) |
| Sections found | 65 (title page, imprint, Chapters I to LXI, colophon, uncopyright) | 66 (licence, title, preface, list of illustrations, Chapters I to LXI, licence end) |
| Pages at Small / Medium / Large | 513 / 801 / 1114 | 853 at Medium |
| Layout of the whole book, one size | 0.7 s warm, about 4 s on a cold first load | about 2 s to open and lay out |

- **No conversion is needed.** An epub is a zip of XHTML; JSZip and the browser's DOMParser are enough. epub.js isn't needed because the cabin does its own layout.
- **Pagination by clipping works well.** Each page is the whole chapter's text, typeset once, shifted up and clipped to that page's lines (`clipRect`). Turning a page inside a chapter costs nothing (no re-typesetting). Crossing into a new chapter re-typesets that chapter in troika's worker, which takes a moment for long chapters.
- **Page counts are high because the type is big.** 801 pages at Medium for a book a printed hardback fits in about 400: the page is small and 15 pt is large print. That's what headset readability needs, and it argues for a bigger page when held.
- **Real italics work.** troika 0.54 supports per-range fonts (`styleRanges`), so `<em>` and `<i>` use Literata Italic with correct line breaking. A faux slant in the shader was tried first and dropped.
- **Size changes keep your place.** The whole book is laid out for the other two sizes in the background after opening, so changing size is instant (about 20 ms). Your place is remembered as a character position, set by turning pages, so going back and forth between sizes always returns to the same page.
- **Your place is saved** per book in `localStorage` (`readingLab:pos:<title|author|length>`), with the text size.
- **Not yet checked:** a book with images, footnotes worth reading (Standard Ebooks endnotes are skipped with their links), right-to-left or CJK text (troika would fetch fallback fonts from its CDN), a very large book (1,000+ pages of Medium in one chapter), and anything in the headset.

## How it works

The built app exposes its internals on `window.__room` (scene, renderer, camera, rig, `usables`, `ACTIONS`). `lab/reading-lab.js` waits for that and then:

1. Builds the book (cover boards, page blocks, spine, two paper planes) with its own bundled copy of three r186, matching the app's revision.
2. Hides `Open_Book` and puts the new book at the same spot on the coffee table.
3. Registers itself as a usable (`R.usables` plus an `R.ACTIONS.readingLab` handler), so the app's own E key and VR grip work on it with no changes to the app.
4. Updates the held pose from an invisible helper mesh's `onBeforeRender`, using `renderer.xr.getCamera()` in VR and the desktop camera otherwise. The same hook polls the controllers' grip buttons for page turning.
5. Fetches the epub, parses it (`src/epub.js`), lays it out and shows the current spread.

### Parsing (`src/epub.js`)

- `META-INF/container.xml` gives the package (OPF); its spine gives the reading order (items with `linear="no"` and the EPUB 3 nav document are skipped). A `META-INF/encryption.xml` that encrypts anything other than fonts is reported as DRM.
- Each XHTML body is walked into blocks: headings (`h1` to `h6`, or a `header`/`hgroup` that contains one), paragraphs (any block element), section breaks (`hr`) and line breaks (`br`). Italic ranges come from `i`, `em`, `cite`, `var`, `dfn` and inline `font-style: italic`.
- Skipped: scripts, styles, images, SVG, MathML, media, noterefs and page-break markers, hidden elements, `figcaption` and anything with the class `caption` (Gutenberg leaves the captions of its removed illustrations inside headings).
- Whitespace collapses to single spaces, runs of non-breaking spaces included (Gutenberg uses them for layout); a lone non-breaking space between words stays. Soft hyphens and word joiners (U+2060, which Standard Ebooks puts before every em dash) are dropped, because troika would draw a gap for them. Line breaks in the source are spaces; only `<br>` makes a new line.
- Blocks are grouped into sections, a new one at each heading. A file that doesn't open with a heading continues the section before it (Gutenberg splits files by size, mid-chapter). A heading that is only a number or Roman numeral becomes "Chapter I".
- Each section becomes one string: paragraphs separated by newlines, indented with four non-breaking spaces (troika has no first-line indent), except the first after a heading, a break or a quotation. A run of quoted paragraphs (a letter, a verse) gets an empty line before and after, because troika can't indent a whole block.
- The book opens at the first section marked as body matter (`epub:type` bodymatter or chapter), else the first heading starting with Chapter, Part or Book, else the start.

### Layout and pagination (`src/reading-lab.js`)

- Each section is typeset once per text size with troika's `getTextRenderInfo` (same parameters as the page text, `includeCaretPositions` on). The caret positions give each character's line, so the code keeps, per section, the line of every character and the first character of every line.
- Pages hold `floor(text height / line height)` lines (23 at Medium). A section's first page gives six lines to the chapter heading. Sections always start on a new page; there is no widow or orphan control yet.
- Each page side is one troika `Text` holding its whole section, positioned so the page's first line sits at the top of the text area and clipped to the page's lines. The heading, running head (book title on the left, chapter on the right, none on a chapter's first page) and page number are their own small `Text` objects.

Lighting choices (unchanged from round 1):

- The room uses baked lightmaps, which only suit objects that don't move, so the book uses live lighting from the room's lights and environment map.
- The minimum brightness is a small emissive floor on the paper (0.09).
- The book light is a warm emissive boost (0.32) plus a visible brass lamp. It is not a real light, because adding one to the scene would make every material recompile and could clash with the app's light slots.

Known rough edges, all fine for a test:

- Two copies of three.js end up on the page (the app's and the lab's). Same revision, so it works, with a console warning.
- In VR, a grip pointing at another usable object behind the held book uses that object as well (the app's own use runs first).
- Turning into a new chapter shows the old page for a moment while the new chapter typesets.
- Hand tracking can only turn forward (a pinch). Previous page, size and putting down need controllers or a gesture of their own.
- No page-turn animation or sound yet.

### Round 3: shelf books (desktop browser, local server)

- Pulling *Meditations* with **F**, it opened in the hand after 0.6 s and read correctly; **H** sent the closed book flying home and it sat in its place again (visible in the batch, active in the pull system). The coffee-table book came back at its saved place.
- All six bundled books open and paginate at Medium: *Meditations* 309 pages (17 sections), *The Republic* 1,343 (14), *Zarathustra* 745 (182), *Thucydides* 1,272 (40), *The Art of War* 499 (26), *Metamorphoses* 964 (167). Each takes 0.4 to 2 s to open, except a first open of *The Art of War*.
- **The Art of War needs fallback fonts.** Giles's notes quote about 1,600 different Chinese characters, which Literata doesn't have, so troika fetches Noto fallback fonts from its CDN. The first open took over 20 s; afterwards (cached) 1.6 s. The Chinese renders correctly. One character, ʽ (U+02BD, in "Chʽi"), shows as a box.
- A stand-in page for a book with no epub (*Dune*), and attaching, opening and removing an epub for *Foundation*, all worked.
- Found and fixed along the way: a page side switching to a new section showed the previous section's text, shifted, until the new one finished typesetting (now it shows nothing until it's ready), and grouped headings got a stray space ("Part I : ...").
- Not checked: the VR hold-up-to-read distance in the headset (45 cm may need tuning), and hand tracking.

### Round 4: your library, and saving your place

**Where the books live.** All epubs are in the Personal_Web library (Firebase project `personal-web-journal`): the file at `library/<uid>/books/<id>.epub` in Storage and a record at `users/<uid>/library/<id>` in Firestore, both readable only by you (the deployed rules check the signed-in user's uid). Round 3 had shipped six public-domain epubs with the site and let you attach your own to a shelf book on one device (IndexedDB); both are gone, and the epubs were never pushed (the commits were rewritten before publishing).

Seven books were added to the library for the cabin on 20 December 2026, the way the website's own upload does it (epub and, for the shelf books, the shelf's cover image at `library/<uid>/covers/<id>.jpg`, with a download token; a record with title, author, category, fileUrl, coverUrl, coverPath, status `unread`, percentage 0, empty chapter, CFI and highlights, lastRead null, uploadedAt): *Pride and Prejudice* and the six public-domain shelf books (Standard Ebooks editions; *The Republic* is taken out of their Plato *Dialogues*). The library already held four of the copyrighted shelf books, now mapped too. Done with `gcloud storage cp` and the Firestore REST API, signed in as the project's owner; `gcloud` needs `--billing-project=personal-web-journal` (REST: `x-goog-user-project: personal-web-journal`), because its default quota project is one this account can't use.

**Signing in** (`lab/src/library.js`) uses Firebase Auth with the same project and settings as the cabin's `web/src/cloud.js`, so the two share one sign-in (Firebase keeps it in the site's IndexedDB, and either sign-in button works). Sign in before entering VR: Google's window can't open in immersive mode. The epub is fetched from Storage with your ID token (`Authorization: Firebase <token>`), like the memory book's files, and kept in Cache Storage (`star-cabin-books`), which is cleared when you sign out. Signing in or out while reading reopens the book (or its sign-in page).

**Saving your place** (autosave):

- Every page turn saves your place at once on the device (localStorage) and, 2.5 s after the last turn, to the book's library record. It's also sent straight away when the book is put down or switched, and when the page is hidden or closed. The panel shows when it was last saved to the library.
- On the record it writes what the website's reader writes: `percentage` (characters read before your place), `currentChapter` (the chapter heading), `status` (`reading`, or `finished` from 99 %), `lastRead` (server time) and `currentCfi`. For `currentCfi` the cabin writes the chapter's spine href (for example `text/chapter-13.xhtml`), which the website's reader already accepts as a position (it saves one itself when it has no exact CFI): the website reopens at the start of that chapter. The cabin's exact place goes in a field of its own, `cabin: { s, c, size, at }` (section, character, text size, time).
- Opening a book takes the newest of three places: this device's, the cabin's on the record (another device), and the website's (`currentCfi` when `lastRead` is newer than the cabin's save; the cabin goes to the start of that chapter, since it can't follow a CFI inside one). Merely opening a book saves nothing to the record, so it never replaces the website's exact place with a chapter start.
- The parser keeps each section's spine href, idref and spine index for this (`sectionOfCfi` on a parsed book maps a CFI or href to a section).

**Where each epub is.** The file's path is taken from the record's `fileUrl`, not assumed: older uploads (*Hyperion*, *A Memory Called Empire*, *A Desolation Called Peace*) sit at `library/books/<id>.epub`, newer ones at `library/<uid>/books/<id>.epub`. Note that the deployed Storage rules only limit `library/<uid>/...` to its owner; the older `library/books/...` files fall under the catch-all rule, readable by any signed-in user of the project.

Tested (20 December 2026, desktop browser at `localhost:5500`):

- Signed out: every book opens on its sign-in page; shelf books with no library book say they aren't in the cabin yet.
- Signing in while the page was open reopened the coffee-table book from the library (801 pages; 6 s to download and parse the first time, 0.3 s from the cache after a reload).
- Autosave: four page turns, and 2.5 s later the record held `status: reading`, `currentChapter: Chapter II`, `currentCfi: text/chapter-2.xhtml`, a new `lastRead` and `cabin: { s: 3, c: 644, size: 1 }`; the panel showed the time it saved.
- A newer website place (written to the record as the website's reader does, `epubcfi(/6/24[chapter-10.xhtml]!...)`) reopened the cabin at the start of Chapter X; turning a page there saved the cabin's place again.
- *Hyperion*, read on the website to 21 %, opened in the cabin at Chapter 2, 21 % in.
- All four copyrighted shelf books and the new ones open from the library. The first open of a large one took 8 to 23 s (download, parse and layout), a second open about 1 s.
- The test progress on *Pride and Prejudice* was reset to unread afterwards; no other record was written to.

## Rebuilding

```sh
cd lab
npm ci
npm run build
```

`lab/src/reading-lab.js`, `lab/src/epub.js`, `lab/src/shelf.js` and `lab/src/library.js` are the source. `lab/reading-lab.js`, `lab/literata-400.woff` and `lab/literata-400-italic.woff` are the built files that `reading.html` loads.

To test locally, serve the repo root (the app loads its files from the site root, for example `python -m http.server 8765`) and open `http://127.0.0.1:8765/reading.html`. `window.__readingLab` has `openShelf(slug)`, `closeShelf()`, `flush()` (save to the library now), `open(entryOrUrlOrBlob)`, `turn(±1)`, `setSize(0|1|2)`, `goTo(section, charIndex)`, `hold(bool)`, `setLight({floor, bookLight})`, and `epub`, `pages`, `state` and `layoutMs` for inspection.

The library's *Pride and Prejudice* and the six shelf epubs were made from Standard Ebooks' source repositories on GitHub (the `src` folder zipped with `mimetype` stored first), because their download link answers scripted requests with a web page instead of the file.

## Epub: limits and your own library

- DRM-protected store purchases (Kobo, Google Play Books, Apple Books, most Kindle) can't be opened. The reader says so when `encryption.xml` shows it.
- Kindle files (AZW, KFX) that are DRM-free need converting to epub first, for example with Calibre.
- PDF would be a separate path (pdf.js) with fixed pages, so small print stays small.

**The books live in the Personal_Web library** (since round 4, see above): its epub library and reader (epub.js plus the speed-reading mode) and the cabin read the same files and share your place.

## Next steps

1. **Headset check.** Open `reading.html` on the headset and compare the sizes and the lighting at night, golden hour and day. Try `?res=1.2`. Check the grip controls and whether page turning with the grips feels natural.
2. **First open speed.** A large epub takes up to 20 s to open the first time. Show progress, and fetch the books mapped to the shelf in the background after sign-in so they're cached before you reach for them.
3. **Page turning.** A curling page driven by hand or controller, with a paper sound. Pre-typeset the next chapter so crossing chapters doesn't flash.
4. **Typesetting.** Widow and orphan control, chapters opening on a right-hand page, a real block indent for letters and verse (a second `Text` per quoted run), drop caps, hyphenation.
5. **Comfort.** Snap the book onto surfaces when put down. When lying on a bed, the book settles above your chest. Consider a larger held page, since the type is large.
6. **Exact places with the website.** The cabin and the website share places at chapter level. Exact places both ways need CFI mapping: generating a CFI for a character (spine step, element path, character offset) and following one into a section.
7. **Move into `vr-home`.** Build it as a proper module there, using the app's own three.js instead of a second copy.

## Credits

- *Pride and Prejudice* by Jane Austen (1813), public domain. The default epub is the Standard Ebooks edition; their work on it is dedicated to the public domain (CC0).
- The six shelf epubs are Standard Ebooks editions (CC0) of public-domain works and translations: Marcus Aurelius tr. George Long; Plato tr. Benjamin Jowett; Nietzsche tr. Thomas Common; Thucydides tr. Richard Crawley; Sun Tzu tr. Lionel Giles; Ovid (various translators).
- Literata (regular and italic) by TypeTogether, SIL Open Font License, via @fontsource/literata.
- troika-three-text, MIT licence.
- JSZip, MIT licence (dual-licensed MIT or GPLv3).
