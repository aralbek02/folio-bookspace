import { ArrowUpRight, Bookmark, BookmarkCheck, Star } from 'lucide-react';
import type { Book } from '@/data/books';
import { BookCover } from './BookCover';

export function BookCard({ book, saved, onSave, onDetails }: {
  book: Book;
  saved: boolean;
  onSave: (id: string) => void;
  onDetails: (book: Book) => void;
}) {
  return (
    <article className="book-card group min-w-0">
      <div className="cover-frame relative overflow-hidden">
        <button type="button" className="cover-open" onClick={() => onDetails(book)} aria-label={`View details for ${book.title}`}><BookCover book={book}/></button>
        <button type="button" className={`save-float ${saved ? 'is-saved' : ''}`} onClick={() => onSave(book.id)} aria-label={`${saved ? 'Remove' : 'Add'} ${book.title} ${saved ? 'from' : 'to'} reading list`} aria-pressed={saved}>
          {saved ? <BookmarkCheck size={17} aria-hidden="true"/> : <Bookmark size={17} aria-hidden="true"/>}
        </button>
      </div>
      <div className="book-meta"><span>{book.genre}</span><span className="rating"><Star size={12} fill="currentColor" aria-hidden="true"/> {book.rating.toFixed(1)}</span></div>
      <button type="button" className="book-title-button" onClick={() => onDetails(book)}>{book.title}<ArrowUpRight size={16} aria-hidden="true"/></button>
      <p className="book-byline">{book.author}</p>
    </article>
  );
}
