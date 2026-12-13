'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Bookmark, ChevronDown, Compass, Heart, Menu, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { books, GENRES, type Book, type Genre } from '@/data/books';
import { BookCard } from './BookCard';
import { BookCover } from './BookCover';
import { BookDetailsDialog } from './BookDetailsDialog';
import { ReadingShelf } from './ReadingShelf';

type SortMode = 'recommended' | 'rating' | 'az' | 'newest';
type Page = 'discover' | 'shelf';
const STORAGE_KEY = 'folio-reading-shelf-v1';

export function LibraryApp() {
  const [page, setPage] = useState<Page>('discover');
  const [genre, setGenre] = useState<Genre>('All books');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortMode>('recommended');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [details, setDetails] = useState<Book | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const catalogRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const data = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(data)) {
        const validUnique = Array.from(new Set(data.filter((item): item is string => typeof item === 'string' && books.some(b => b.id === item))));
        setSavedIds(validUnique);
      }
    } catch { /* Empty list is an intentionally safe fallback. */ }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) { try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds)); } catch { /* Private browsing may restrict storage. */ } } }, [hydrated, savedIds]);

  const toggleSaved = useCallback((id: string) => setSavedIds(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]), []);
  const filtered = useMemo(() => {
    const q = search.trim().toLocaleLowerCase();
    const items = books.filter(b => (genre === 'All books' || b.genre === genre) && (!q || `${b.title} ${b.author} ${b.genre}`.toLocaleLowerCase().includes(q)));
    if (sort === 'rating') items.sort((a,b) => b.rating - a.rating || a.title.localeCompare(b.title));
    else if (sort === 'az') items.sort((a,b) => a.title.localeCompare(b.title));
    else if (sort === 'newest') items.sort((a,b) => b.year - a.year);
    return items;
  }, [search, genre, sort]);
  const shelfBooks = useMemo(() => savedIds.map(id => books.find(b => b.id === id)).filter((b): b is Book => Boolean(b)), [savedIds]);
  function showCatalog() { setPage('discover'); setMobileNav(false); window.setTimeout(() => catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 25); }
  function openSearch() { setPage('discover'); setMobileNav(false); window.setTimeout(() => { catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); searchRef.current?.focus(); }, 25); }
  function openShelf() { setPage('shelf'); setMobileNav(false); window.scrollTo({top:0,behavior:'smooth'}); }
  function setActiveGenre(g: Genre) { setGenre(g); setPage('discover'); }
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <div className="top-notice"><span className="top-notice-dot"/> AN OPEN LIBRARY FOR CURIOUS MINDS <span className="top-notice-divider">/</span> EST. 2026</div>
      <header className="site-header">
        <div className="site-header-inner">
          <button type="button" className="brand" onClick={() => { setPage('discover'); window.scrollTo({top:0,behavior:'smooth'}); }} aria-label="FOLIO home"><span className="brand-mark" aria-hidden="true">F<span className="brand-mark-dot">.</span></span><span>folio<span className="brand-dot">.</span></span></button>
          <nav className={`main-nav ${mobileNav ? 'mobile-open' : ''}`} aria-label="Primary">
            <button type="button" className={page === 'discover' ? 'nav-active' : ''} aria-current={page === 'discover' ? 'page' : undefined} onClick={showCatalog}>Discover</button>
            <button type="button" onClick={openSearch}>Explore books</button>
            <button type="button" className={page === 'shelf' ? 'nav-active' : ''} aria-current={page === 'shelf' ? 'page' : undefined} onClick={openShelf}>My reading list <span className="nav-count">{savedIds.length}</span></button>
          </nav>
          <div className="header-actions"><button className="header-search" type="button" onClick={openSearch} aria-label="Search books"><Search size={20} aria-hidden="true"/></button><button className="shelf-button inline-flex items-center gap-2 transition-colors duration-200" type="button" onClick={openShelf} aria-label={`My shelf (${savedIds.length} saved)`}><Bookmark size={17} aria-hidden="true"/><span>My shelf</span><span className="shelf-count">{savedIds.length}</span></button><button type="button" className="mobile-menu-toggle" onClick={() => setMobileNav(v => !v)} aria-label={mobileNav ? 'Close menu' : 'Open menu'} aria-expanded={mobileNav}>{mobileNav ? <X size={22} aria-hidden="true"/> : <Menu size={22} aria-hidden="true"/>}</button></div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        {page === 'discover' ? <>
          <section className="hero-wrap" aria-labelledby="hero-heading"><div className="hero-shell">
            <div className="hero-copy"><div className="hero-kicker"><span className="kicker-mark"/> GOOD STORIES, BETTER DAYS <span className="kicker-number">01 / 03</span></div>
              <h1 id="hero-heading">A world of<br/>stories, <em>one</em><br/><span className="hero-outline">page away.</span></h1>
              <p>Slow down, turn the page, and discover a book that stays with you. Curated reads for every kind of curious mind.</p>
              <div className="hero-actions"><button className="button-primary hero-button transition-all duration-200 hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-lime-300" type="button" onClick={showCatalog}>Explore the collection <ArrowUpRight size={18} aria-hidden="true"/></button><span className="hero-rule" aria-hidden="true"/><span className="hero-secondary">12 thoughtfully picked books</span></div>
              <div className="hero-bottomline"><span>INDEPENDENT READS. ENDLESS WORLDS.</span><span><ArrowDown size={15} aria-hidden="true"/> SCROLL TO DISCOVER</span></div>
            </div>
            <div className="hero-visual" aria-label="A curated collection of featured books">
              <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
              <div className="hero-feature-label"><span className="small-star">✳</span> THE EDITOR&apos;S PICK <span>NO. 01</span></div>
              <div className="hero-book book-back"><BookCover book={books[5]} large/></div>
              <div className="hero-book book-front"><BookCover book={books[0]} large/></div>
              <div className="hero-stamp"><span>FIND<br/>YOUR<br/>STORY</span><span className="stamp-star">✳</span></div>
              <span className="hero-art-caption">A little library, a lot of worlds.</span>
            </div>
          </div></section>

          <div className="marquee-strip" aria-hidden="true"><div>READ. REFLECT. REPEAT. <span>✳</span> THE JOY OF GETTING LOST IN A GOOD BOOK <span>✳</span> READ. REFLECT. REPEAT. <span>✳</span></div></div>

          <section ref={catalogRef} id="books" className="catalog-section section-container mx-auto w-full" aria-labelledby="catalog-heading">
            <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-circle"/> HANDPICKED FOR YOUR SHELF</p><h2 id="catalog-heading">The reading room<span className="period">.</span></h2><p>Find something wonderful between the covers.</p></div><div className="catalog-counter"><span>{String(filtered.length).padStart(2,'0')}</span><small>BOOKS<br/>TO EXPLORE</small></div></div>
            <div className="catalog-toolbar"><div className="search-field flex items-center gap-3 bg-white focus-within:ring-2 focus-within:ring-green-300"><Search size={19} aria-hidden="true"/><label className="sr-only" htmlFor="book-search">Search books by title, author or genre</label><input ref={searchRef} id="book-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title, author or genre..." type="search"/></div><label className="sort-box" htmlFor="sort-books"><SlidersHorizontal size={16} aria-hidden="true"/><span>Sort:</span><select value={sort} id="sort-books" onChange={e => setSort(e.target.value as SortMode)}><option value="recommended">Our picks</option><option value="rating">Highest rated</option><option value="az">Title A–Z</option><option value="newest">Newest first</option></select><ChevronDown size={15} aria-hidden="true"/></label></div>
            <div className="genre-row" role="group" aria-label="Filter books by genre">{GENRES.map(g => <button key={g} type="button" className={`genre-pill transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime-500 ${genre === g ? 'genre-active' : ''}`} aria-pressed={genre === g} onClick={() => setActiveGenre(g)}>{g}{genre === g && <span className="genre-indicator" aria-hidden="true"/>}</button>)}</div>
            {filtered.length > 0 ? <div className="book-grid grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{filtered.map(book => <BookCard key={book.id} book={book} saved={savedIds.includes(book.id)} onSave={toggleSaved} onDetails={setDetails}/>)}</div> : <div className="empty-results"><div className="empty-icon" aria-hidden="true"><Search size={30} aria-hidden="true"/></div><h3>No stories found.</h3><p>Try another search or explore a different genre.</p><button type="button" className="button-primary" onClick={() => { setSearch(''); setGenre('All books'); }}>Show all books <ArrowRight size={16} aria-hidden="true"/></button></div>}
            <div className="catalog-end"><span>✳ &nbsp; YOU&apos;VE REACHED THE END OF OUR LITTLE SHELF</span><span>MORE STORIES, SOON.</span></div>
          </section>
          <section className="recommend-section section-container" aria-labelledby="recommend-heading">
            <div className="recommend-heading"><div><p className="eyebrow">✳ &nbsp; A LITTLE SOMETHING EXTRA</p><h2 id="recommend-heading">Start with these<span className="period">.</span></h2></div><span>THREE EDITORIAL FAVORITES</span></div>
            <div className="recommend-grid">{[books[0],books[4],books[8]].map((book,i) => <button type="button" key={book.id} className="recommend-item group" onClick={() => setDetails(book)} aria-label={`Read about the recommended book ${book.title}`}><span className="recommend-index">0{i+1}</span><span className={`recommend-symbol cover-${book.theme}`} aria-hidden="true">{book.emblem}</span><span className="recommend-copy"><strong>{book.title}</strong><small>{book.author} · {book.genre}</small></span><ArrowUpRight size={19} aria-hidden="true"/></button>)}</div>
          </section>
          <section className="story-section section-container"><div className="story-card"><div className="story-icon" aria-hidden="true"><Sparkles size={22} aria-hidden="true"/></div><p className="eyebrow">THE FOLIO PHILOSOPHY</p><h2>We believe the right book<br/>finds you at the <em>right time.</em></h2><p>Less noise. More stories. Save what you love, keep your reading list close, and let curiosity lead the way. No accounts, no distractions.</p><button type="button" className="story-link" onClick={openShelf}>Visit your reading list <ArrowUpRight size={18} aria-hidden="true"/></button><span className="story-decoration" aria-hidden="true">✳</span></div></section>
          <section className="mini-benefits section-container" aria-label="Why Folio"><div><BookOpen size={22} aria-hidden="true"/><h3>Curated, not crowded</h3><p>A considered selection of classics and essential reads.</p></div><div><Heart size={22} aria-hidden="true"/><h3>Made for readers</h3><p>Comfortable browsing, useful details, zero clutter.</p></div><div><Compass size={22} aria-hidden="true"/><h3>Your next chapter</h3><p>Find, save and revisit what speaks to you.</p></div></section>
        </> : <section className="shelf-page section-container"><ReadingShelf books={shelfBooks} onRemove={toggleSaved} onDetails={setDetails} onExplore={showCatalog}/></section>}
      </main>
      <footer className="footer"><div className="section-container footer-inside"><div><span className="footer-brand">folio<span>.</span></span><p>A quieter corner of the internet for good books.</p></div><div className="footer-right"><span>BOOKSPACE · INTRODUCTION TO WEB DESIGN · 2026</span><span>PROJECT BY ҚУАНЫШЕВ АРАЛБЕК · ИСУ-25-2-2</span><span className="footer-github" id="source-link">SOURCE: <a href="https://github.com/aralbek02/folio-bookspace" target="_blank" rel="noopener noreferrer">GITHUB.COM/ARALBEK02/FOLIO-BOOKSPACE</a></span></div></div></footer>
      <BookDetailsDialog book={details} saved={Boolean(details && savedIds.includes(details.id))} onClose={() => setDetails(null)} onSave={toggleSaved}/>
    </>
  );
}
