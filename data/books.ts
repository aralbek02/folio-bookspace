export const GENRES = ['All books', 'Classics', 'Fiction', 'Adventure', 'Philosophy', 'Sci-fi'] as const;
export type Genre = (typeof GENRES)[number];
export type BookGenre = Exclude<Genre, 'All books'>;
export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  genre: BookGenre;
  pages: number;
  rating: number;
  theme: 'forest'|'clay'|'royal'|'plum'|'sky'|'sand'|'black'|'mint'|'rose'|'olive'|'rust'|'slate';
  emblem: string;
  descriptor: string;
  synopsis: string;
  takeaway: string;
};

// Reading descriptions are editorial summaries, not copyrighted excerpts.
// A public-domain or classic title appearing here does not imply that this app hosts a copy.
export const books: Book[] = [
  {id:'gatsby',title:'The Great Gatsby',author:'F. Scott Fitzgerald',year:1925,genre:'Classics',pages:180,rating:4.7,theme:'forest',emblem:'✧',descriptor:'THE AMERICAN DREAM',synopsis:'A mysterious millionaire hosts glittering parties on Long Island while holding on to an impossible dream of love and reinvention.',takeaway:'For readers who love beautiful prose and stories beneath the surface.'},
  {id:'little-prince',title:'The Little Prince',author:'Antoine de Saint-Exupéry',year:1943,genre:'Fiction',pages:96,rating:4.9,theme:'clay',emblem:'✳',descriptor:'A STORY FOR ALL AGES',synopsis:'A small traveler from another planet asks questions about friendship, affection, and the strange priorities of adults.',takeaway:'For anyone looking for a gentle, imaginative read.'},
  {id:'dorian',title:'The Picture of Dorian Gray',author:'Oscar Wilde',year:1890,genre:'Classics',pages:254,rating:4.6,theme:'royal',emblem:'◈',descriptor:'BEAUTY & CONSEQUENCE',synopsis:'A young man makes a dangerous bargain with vanity when a portrait begins reflecting the price of his choices.',takeaway:'For readers interested in art, ethics, and atmospheric fiction.'},
  {id:'frankenstein',title:'Frankenstein',author:'Mary Shelley',year:1818,genre:'Sci-fi',pages:280,rating:4.7,theme:'plum',emblem:'⚡',descriptor:'A MODERN PROMETHEUS',synopsis:'A scientist creates life, then struggles with the responsibility and suffering that follow his achievement.',takeaway:'For reflective readers who enjoy the origins of science fiction.'},
  {id:'alice',title:'Alice in Wonderland',author:'Lewis Carroll',year:1865,genre:'Adventure',pages:200,rating:4.8,theme:'sky',emblem:'♧',descriptor:'DOWN THE RABBIT HOLE',synopsis:'A curious girl follows a white rabbit into a world of riddles, absurd rules, and unforgettable characters.',takeaway:'For playful imagination and joyful literary nonsense.'},
  {id:'pride',title:'Pride and Prejudice',author:'Jane Austen',year:1813,genre:'Classics',pages:432,rating:4.9,theme:'rose',emblem:'❦',descriptor:'A NOVEL OF MANNERS',synopsis:'Elizabeth Bennet and Mr. Darcy navigate first impressions, class expectations, family pressure, and growing affection.',takeaway:'For witty dialogue and character-driven romance.'},
  {id:'time-machine',title:'The Time Machine',author:'H. G. Wells',year:1895,genre:'Sci-fi',pages:118,rating:4.5,theme:'black',emblem:'⌛',descriptor:'THE FUTURE IS STRANGE',synopsis:'A traveler leaps forward through centuries and discovers that the future of humanity is more complicated than progress.',takeaway:'For big ideas in a short, fast-moving science-fiction story.'},
  {id:'sherlock',title:'A Study in Scarlet',author:'Arthur Conan Doyle',year:1887,genre:'Adventure',pages:188,rating:4.6,theme:'mint',emblem:'✣',descriptor:'A CASE OF DEDUCTION',synopsis:'Dr. Watson meets Sherlock Holmes and joins an investigation that reveals the detective’s extraordinary methods.',takeaway:'For readers who love mysteries and clever reasoning.'},
  {id:'meditations',title:'Meditations',author:'Marcus Aurelius',year:180,genre:'Philosophy',pages:304,rating:4.8,theme:'olive',emblem:'◉',descriptor:'NOTES TO THE SELF',synopsis:'Personal reflections on duty, self-control, impermanence, and what can be influenced by one’s own actions.',takeaway:'For quiet reflection and a practical introduction to Stoicism.'},
  {id:'treasure',title:'Treasure Island',author:'Robert Louis Stevenson',year:1883,genre:'Adventure',pages:240,rating:4.6,theme:'sand',emblem:'✦',descriptor:'A MAP. A SECRET.',synopsis:'Young Jim Hawkins finds a treasure map and sets sail on a journey full of danger, betrayal, and adventure.',takeaway:'For readers wanting a vivid, classic adventure.'},
  {id:'odyssey',title:'The Odyssey',author:'Homer',year:-700,genre:'Classics',pages:384,rating:4.7,theme:'rust',emblem:'☼',descriptor:'THE LONG WAY HOME',synopsis:'Odysseus faces monsters, temptations, and the sea as he tries to return to Ithaca after the Trojan War.',takeaway:'For epic storytelling, mythology, and the meaning of home.'},
  {id:'republic',title:'The Republic',author:'Plato',year:-375,genre:'Philosophy',pages:416,rating:4.5,theme:'slate',emblem:'◇',descriptor:'QUESTIONS OF JUSTICE',synopsis:'Socrates and his companions explore justice, education, leadership, and the ideal form of a city.',takeaway:'For readers ready to wrestle with foundational ideas.'}
];
