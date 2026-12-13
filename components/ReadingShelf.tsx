import { ArrowRight, Bookmark, BookOpen, X } from 'lucide-react';
import type { Book } from '@/data/books';

export function ReadingShelf({ books, onRemove, onDetails, onExplore }: {
  books: Book[];
  onRemove: (id: string) => void;
  onDetails: (book: Book) => void;
  onExplore: () => void;
}) {
  return (
    <div className="shelf-content">
      {books.length === 0 ? <div className="shelf-empty"><div className="shelf-empty-icon" aria-hidden="true"><Bookmark size={24} aria-hidden="true"/></div><h3>Your shelf starts here.</h3><p>Save a book that catches your eye. We’ll keep it here for your next quiet moment.</p><button className="button-primary" type="button" onClick={onExplore}>Explore books <ArrowRight size={16} aria-hidden="true"/></button></div> : <>
        <div className="shelf-head"><div><p className="eyebrow">YOUR PERSONAL COLLECTION</p><h2>Saved for later<span className="period">.</span></h2><p>{books.length} {books.length === 1 ? 'book' : 'books'} you want to come back to.</p></div><div className="shelf-head-icon" aria-hidden="true"><BookOpen size={27} aria-hidden="true"/></div></div>
        <div className="shelf-list">{books.map(book => <article key={book.id} className="shelf-row"><span className={`shelf-thumb cover-${book.theme}`} aria-hidden="true">{book.emblem}</span><button className="shelf-row-info" type="button" onClick={() => onDetails(book)}><strong>{book.title}</strong><span>{book.author} · {book.genre}</span></button><button className="shelf-remove" type="button" onClick={() => onRemove(book.id)} aria-label={`Remove ${book.title} from reading list`}><X size={19} aria-hidden="true"/></button></article>)}</div>
        <button type="button" onClick={onExplore} className="shelf-explore">Continue exploring <ArrowRight size={16} aria-hidden="true"/></button>
      </>}
    </div>
  );
}
