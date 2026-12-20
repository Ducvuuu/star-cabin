// The special books on the cabin's shelves (vr-home: tools/make_book_covers.py), and the coffee-table book.
//
// A book in the cabin reads the epub of one record in your Personal_Web library (library.js), named here
// by its record id. Which library books appear in the cabin is chosen by hand, in this file: the cabin
// never adds books from the library on its own. A shelf book with no `library` id stays closed (a page
// says so). The epubs themselves are never part of this public site.
//
// color: the cover's colour at its spine edge (how make_book_covers.py colours the spines), used for the
// open book's boards.

export const TABLE_BOOK = { slug: 'pride-and-prejudice', title: 'Pride and Prejudice', author: 'Jane Austen', library: 'GSk2Y6UUmArIyfr3UZLl' };

export const SHELF = [
  { slug: 'dune', title: 'Dune', author: 'Frank Herbert', color: '#b44820' },
  { slug: 'a-memory-called-empire', title: 'A Memory Called Empire', author: 'Arkady Martine', color: '#575249', library: '1777788356577_8uyaaa' },
  { slug: 'the-three-body-problem', title: 'The Three-Body Problem', author: 'Liu Cixin', color: '#1f4e90' },
  { slug: 'meditations', title: 'Meditations', author: 'Marcus Aurelius', color: '#8c5c5d', library: 'JrwRCOCrgVtWUhYxZ17i' },
  { slug: 'dune-messiah', title: 'Dune Messiah', author: 'Frank Herbert', color: '#072d44' },
  { slug: 'children-of-dune', title: 'Children of Dune', author: 'Frank Herbert', color: '#b65d60' },
  { slug: 'god-emperor-of-dune', title: 'God Emperor of Dune', author: 'Frank Herbert', color: '#1f5b41' },
  { slug: 'heretics-of-dune', title: 'Heretics of Dune', author: 'Frank Herbert', color: '#16333d' },
  { slug: 'chapterhouse-dune', title: 'Chapterhouse: Dune', author: 'Frank Herbert', color: '#1c2313' },
  { slug: 'a-desolation-called-peace', title: 'A Desolation Called Peace', author: 'Arkady Martine', color: '#1a1414', library: '1777788406181_udemee' },
  { slug: 'foundation', title: 'Foundation', author: 'Isaac Asimov', color: '#1c1410' },
  { slug: 'hyperion', title: 'Hyperion', author: 'Dan Simmons', color: '#b8a89a', library: '1777788081633_eso0k4' },
  { slug: 'the-left-hand-of-darkness', title: 'The Left Hand of Darkness', author: 'Ursula K. Le Guin', color: '#73c7d9' },
  { slug: 'the-dispossessed', title: 'The Dispossessed', author: 'Ursula K. Le Guin', color: '#791713' },
  { slug: 'children-of-time', title: 'Children of Time', author: 'Adrian Tchaikovsky', color: '#3c3f36' },
  { slug: 'ancillary-justice', title: 'Ancillary Justice', author: 'Ann Leckie', color: '#3a3c3e' },
  { slug: 'babel', title: 'Babel', author: 'R. F. Kuang', color: '#252628', library: '1778750668653_2k15aa' },
  { slug: 'the-republic', title: 'The Republic', author: 'Plato', color: '#7a5b4f', library: '6eaZtqVlwGYjrBhFzJQr' },
  { slug: 'thus-spoke-zarathustra', title: 'Thus Spoke Zarathustra', author: 'Friedrich Nietzsche', color: '#202020', library: '5WSUiI0v44x2OMdcucME' },
  { slug: 'religion-and-nothingness', title: 'Religion and Nothingness', author: 'Keiji Nishitani', color: '#e2e2e3' },
  { slug: 'escape-from-freedom', title: 'Escape from Freedom', author: 'Erich Fromm', color: '#4b4425' },
  { slug: 'the-art-of-loving', title: 'The Art of Loving', author: 'Erich Fromm', color: '#c38834' },
  { slug: 'manifestly-haraway', title: 'Manifestly Haraway', author: 'Donna Haraway', color: '#ee5e1d' },
  { slug: 'history-of-the-peloponnesian-war', title: 'History of the Peloponnesian War', author: 'Thucydides', color: '#2f3135', library: 'gcnKJGjbr9cgDfGyMlQ4' },
  { slug: 'the-art-of-war', title: 'The Art of War', author: 'Sun Tzu', color: '#b71733', library: 'B0qpKnPluJfcPPAatZYs' },
  { slug: 'diplomacy', title: 'Diplomacy', author: 'Henry Kissinger', color: '#c7c5c0' },
  { slug: 'asias-cauldron', title: 'Asia\u2019s Cauldron', author: 'Robert D. Kaplan', color: '#484946' },
  { slug: 'metamorphoses', title: 'Metamorphoses', author: 'Ovid', color: '#877072', library: 'JUrpkjlY2w7s7XI66Pl5' },
  { slug: 'the-tale-of-kieu', title: 'The Tale of Kieu', author: 'Nguyen Du', color: '#8b8d77' },
  { slug: 'the-sorrow-of-war', title: 'The Sorrow of War', author: 'Bao Ninh', color: '#514428' },
  { slug: 'musashi', title: 'Musashi', author: 'Eiji Yoshikawa', color: '#e8e6e0' },
  { slug: 'pachinko', title: 'Pachinko', author: 'Min Jin Lee', color: '#cbd0b7' },
];

export const shelfBook = (slug) => SHELF.find((b) => b.slug === slug) || null;

// A one-section stand-in, laid out like any other book: for a book you need to sign in for, or a shelf
// book that has no library book chosen for it.
export function placeholderBook(b, why) {
  const lines = {
    'signed-out': ['Your books are kept in your library and open once you sign in.', 'Sign in from the Reading test panel (before entering VR).'],
    'no-book': ['This book isn\u2019t in the cabin yet.'],
    error: [`The book couldn\u2019t be opened: ${b.error || 'unknown error'}.`],
  }[why];
  const text = [b.author, '', ...lines].join('\n');
  return {
    title: b.title,
    author: b.author,
    key: `placeholder|${why}|${b.slug}`,
    start: 0,
    chars: text.length,
    placeholder: why,
    sections: [{ title: b.title, heading: b.title, text, italics: [[0, b.author.length]], bodymatter: true, words: 30 }],
  };
}
