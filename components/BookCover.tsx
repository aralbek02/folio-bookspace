import type { Book } from '@/data/books';

export function BookCover({ book, large = false }: { book: Book; large?: boolean }) {
  return (
    <div className={`book-cover cover-${book.theme} ${large ? 'book-cover-large' : ''}`} role="img" aria-label={`Illustrated cover concept for ${book.title} by ${book.author}`}>
      <span className="cover-top">FOLIO LIBRARY · {book.genre.toUpperCase()}</span>
      <span className="cover-emblem" aria-hidden="true">{book.emblem}</span>
      <div className="cover-bottom"><span className="cover-title">{book.title}</span><span className="cover-author">{book.author}</span></div>
    </div>
  );
}
