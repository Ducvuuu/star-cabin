# Reading test

A first experiment in making reading native in Star Cabin: a real open book in the room, lit by the cabin's own lamps, that you can pick up and read in VR. This branch is a test bed only. The real feature should be built in `vr-home`, the source this site is built from.

Date: 20 December 2026. Built on top of the deployed build (`vr-home f57050f`).

## How to try it

Open `reading.html` instead of `index.html` (same site, same assets). The normal cabin is unchanged.

- The open book is on the coffee table by the green sofa. It replaces the room's own `Open_Book` prop.
- **E** on desktop, or **grip** in VR, picks it up. It then follows your head at 40 cm, 13 cm below eye level.
- Using it again steps through Large, Small, Medium, then puts it back on the table.
- Desktop extras: **H** hold, **1 2 3** text size, **F** minimum paper brightness, **B** book light.
- A panel at the top right shows the current state.
- `?res=1.2` (the app's existing framebuffer scale option, default 0.9) is worth trying in the headset for sharper text.

## What it tests

| Question | How the test answers it |
|---|---|
| Is text readable at headset resolution? | Three sizes: Small 12 pt (4.2 mm em), Medium 15 pt (5.3 mm), Large 18 pt (6.4 mm) |
| Which text renderer? | Left page is SDF text (troika-three-text), right page is the same passage drawn into a 2K canvas texture |
| How does the room's lighting treat paper? | Pages are lit live by the cabin's lights, with an optional minimum brightness and a clip-on book light |
| How should it be held? | Lazy follow: the book eases toward its target so small head movements don't shake the text |

The page is 16 x 23 cm (a hardback), with Literata as the typeface, justified text at 1.42 line height, a gutter shadow near the spine and pages angled 7 degrees up from the spine.

## Findings (desktop render at simulated headset resolution)

The held screenshots in `shots/` were rendered at about 25 pixels per degree, roughly what a Quest 3 resolves. They have no lens blur, so the headset is still the real test.

- **Medium reads easily, Small is still readable, Large is comfortable.** Medium is the likely default.
- **SDF text is clearly better.** At the same size, the canvas page is softer and its ink fainter. The real build should use SDF text.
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

## How it works

The built app exposes its internals on `window.__room` (scene, renderer, camera, rig, `usables`, `ACTIONS`). `lab/reading-lab.js` waits for that and then:

1. Builds the book (cover boards, page blocks, spine, two paper planes) with its own bundled copy of three r186, matching the app's revision.
2. Hides `Open_Book` and puts the new book at the same spot on the coffee table.
3. Registers itself as a usable (`R.usables` plus an `R.ACTIONS.readingLab` handler), so the app's own E key and VR grip work on it with no changes to the app.
4. Updates the held pose from an invisible helper mesh's `onBeforeRender`, using `renderer.xr.getCamera()` in VR and the desktop camera otherwise.

Lighting choices:

- The room uses baked lightmaps, which only suit objects that don't move, so the book uses live lighting from the room's lights and environment map.
- The minimum brightness is a small emissive floor on the paper (0.09).
- The book light is a warm emissive boost (0.32) plus a visible brass lamp. It is not a real light, because adding one to the scene would make every material recompile and could clash with the app's light slots.

Known rough edges, all fine for a test:

- Two copies of three.js end up on the page (the app's and the lab's). Same revision, so it works, with a console warning.
- The passage is built into the script. Text is cut at a whole line rather than paginated.
- Paragraph indents use non-breaking spaces, because troika has no first-line indent.

## Rebuilding

```sh
cd lab
npm ci
npm run build
```

`lab/src/reading-lab.js` is the source. `lab/reading-lab.js` and `lab/literata-400.woff` are the built files that `reading.html` loads.

## Epub: what we found

No conversion is needed. An `.epub` is a zip of XHTML chapters, so the browser can unzip and parse it (JSZip or epub.js), and the cabin lays the text out into pages itself with SDF text. Changing the text size then just re-flows the book. Limits:

- DRM-protected store purchases (Kobo, Google Play Books, Apple Books, most Kindle) can't be opened.
- Kindle files (AZW, KFX) that are DRM-free need converting to epub first, for example with Calibre.
- PDF would be a separate path (pdf.js) with fixed pages, so small print stays small.

**The books already exist.** The Personal_Web repo has a working epub library and reader (epub.js plus the speed-reading mode). Epubs sit in Firebase Storage at `library/<uid>/books/<id>.epub` in `personal-web-journal.firebasestorage.app`, with their records in Firestore at `users/<uid>/library`. The memory book in the cabin already signs in with Google through Firebase. So the cabin can read your real library directly instead of keeping its own copy of the books.

Testing with a real book from that library hasn't happened yet: the cloud workspace used for this test had no working Google Cloud sign-in, so the bucket refused to list files. Options for next time: attach an epub directly, download one from the library in a signed-in browser, or build a test epub from Standard Ebooks' public-domain source on GitHub.

## Next steps

1. **Headset check.** Open `reading.html` on the headset and compare the sizes, the two pages and the lighting at night, golden hour and day. Try `?res=1.2`.
2. **Real epub.** Load one book from the Personal_Web library (or a Standard Ebooks title), paginate it per text size, and check chapter headings, italics and long-text performance.
3. **Page turning.** A curling page driven by hand or controller.
4. **Comfort.** Snap the book onto surfaces when put down. When lying on a bed, the book settles above your chest.
5. **Saving your place.** Store the reading position per book in Firestore, shared with the website's reader.
6. **Move into `vr-home`.** Build it as a proper module there, using the app's own three.js instead of a second copy.

## Credits

- *Pride and Prejudice* by Jane Austen (1813), public domain.
- Literata by TypeTogether, SIL Open Font License, via @fontsource/literata.
- troika-three-text, MIT licence.
