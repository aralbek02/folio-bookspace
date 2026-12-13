'use client';

import { useEffect, useRef } from 'react';
import { ArrowRight, Bookmark, BookmarkCheck, Clock3, Star, X } from 'lucide-react';
import type { Book } from '@/data/books';
import { BookCover } from './BookCover';

export function BookDetailsDialog({ book, saved, onClose, onSave }: {
  book: Book | null;
  saved: boolean;
  onClose: () => void;
  onSave: (id: string) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (book && !dialog.open) { dialog.showModal(); closeRef.current?.focus(); }
    else if (!book && dialog.open) dialog.close();
  }, [book]);
  return (
    <dialog ref={dialogRef} className="details-dialog" aria-label={book ? `Details for ${book.title}` : 'Book details'} onClose={onClose} onCancel={onClose} onClick={event => { if (event.target === dialogRef.current) onClose(); }}>
      {book && <div className="detail-content">
        <button ref={closeRef} type="button" className="dialog-close" onClick={onClose} aria-label="Close book details"><X size={21}/></button>
        <div className="detail-cover"><BookCover book={book} large/></div>
        <div className="detail-copy">
          <p className="eyebrow">THE READING ROOM / {book.genre.toUpperCase()}</p>
          <h2>{book.title}</h2><p className="detail-author">by {book.author}</p>
          <div className="detail-metrics"><span><Star size={15} fill="currentColor" aria-hidden="true"/> {book.rating.toFixed(1)} editor pick</span><span><Clock3 size={15} aria-hidden="true"/> {book.pages} pages</span></div>
          <h3>Between the pages</h3><p>{book.synopsis}</p>
          <div className="detail-quote"><span className="quote-spark" aria-hidden="true">✳</span><p>{book.takeaway}</p></div>
          <button type="button" className="button-primary detail-action transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-lime-300" onClick={() => onSave(book.id)} aria-pressed={saved}>
            {saved ? <BookmarkCheck size={18}/> : <Bookmark size={18}/>} {saved ? 'Saved to my shelf' : 'Save to my shelf'} <ArrowRight size={17}/>
          </button>
        </div>
      </div>}
    </dialog>
  );
}
