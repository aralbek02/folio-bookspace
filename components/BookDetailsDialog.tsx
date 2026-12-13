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
    if (book && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!book && dialog.open) {
      dialog.close();
    }
  }, [book]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === 'undefined') return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="details-dialog"
      aria-labelledby={book ? 'detail-dialog-title' : undefined}
      aria-label={book ? undefined : 'Book details'}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {book && (
        <div className="detail-content">
          <button
            ref={closeRef}
            type="button"
            className="dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close book details"
          >
            <X size={21} aria-hidden="true" />
          </button>
          <div className="detail-cover">
            <BookCover book={book} large />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">THE READING ROOM / {book.genre.toUpperCase()}</p>
            <h2 id="detail-dialog-title">{book.title}</h2>
            <p className="detail-author">by {book.author}</p>
            <div className="detail-metrics">
              <span>
                <Star size={15} fill="currentColor" aria-hidden="true" /> {book.rating.toFixed(1)} editor pick
              </span>
              <span>
                <Clock3 size={15} aria-hidden="true" /> {book.pages} pages
              </span>
            </div>
            <h3>Between the pages</h3>
            <p>{book.synopsis}</p>
            <div className="detail-quote">
              <span className="quote-spark" aria-hidden="true">✳</span>
              <p>{book.takeaway}</p>
            </div>
            <button
              type="button"
              className="button-primary detail-action transition-colors duration-200 focus-visible:ring-4 focus-visible:ring-lime-300"
              onClick={() => onSave(book.id)}
              aria-pressed={saved}
            >
              {saved ? <BookmarkCheck size={18} aria-hidden="true" /> : <Bookmark size={18} aria-hidden="true" />}{' '}
              {saved ? 'Saved to my shelf' : 'Save to my shelf'} <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
