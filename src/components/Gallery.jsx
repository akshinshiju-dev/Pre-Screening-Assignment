import { useState, useReducer, useCallback, useMemo, useEffect } from 'react';

import useFetchPhotos from '../hooks/useFetchPhotos';
import {
  favouriteReducer,
  loadFavourites,
  saveFavourites,
} from '../reducer/favouriteReducer';
import Loader     from './Loader';
import SearchBar  from './SearchBar';
import PhotoCard  from './PhotoCard';
import PhotoModal from './PhotoModal';


/**
 * Gallery — Orchestrator component.
 *
 * React hooks used (all 7 assignment requirements):
 *   useFetchPhotos  → custom hook: photos, loading, error          (req #2, #6)
 *   useReducer      → favourites: ADD_FAVOURITE / REMOVE_FAVOURITE  (req #5)
 *   useEffect       → persist to localStorage on change             (req #5)
 *   useState        → controlled search term                        (req #4)
 *   useCallback     → stable search handler (no SearchBar re-render) (req #7)
 *   useMemo         → filtered photos (no unnecessary recomputes)    (req #7)
 */
function Gallery() {
  // ── Data ──────────────────────────────────────────────────────────────────
  const { photos, loading, error } = useFetchPhotos();

  // ── Favourites ─────────────────────────────────────────────────────────────
  // loadFavourites as 3rd arg initializes synchronously from localStorage
  const [favourites, dispatch] = useReducer(favouriteReducer, undefined, loadFavourites);

  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  // ── Search ─────────────────────────────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState('');

  // ── Modal: which photo is open (null = closed) ─────────────────────────────
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // useCallback — stable function ref, prevents SearchBar re-rendering on heart toggle
  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  // useMemo — recomputes filtered list only when photos or searchTerm change
  const filteredPhotos = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return photos;
    return photos.filter((p) => p.author.toLowerCase().includes(q));
  }, [photos, searchTerm]);

  // Toggle favourite
  const handleToggleFavourite = useCallback((id) => {
    dispatch({
      type: favourites.includes(id) ? 'REMOVE_FAVOURITE' : 'ADD_FAVOURITE',
      payload: id,
    });
  }, [favourites]);

  // Open modal for a clicked photo
  const handlePhotoClick = useCallback((photo) => {
    setSelectedPhoto(photo);
  }, []);

  // Close modal
  const handleModalClose = useCallback(() => {
    setSelectedPhoto(null);
  }, []);

  const favCount = favourites.length;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col">

      {/* ── Header ── */}
      <header className="relative overflow-hidden">
        {/* Thin top accent line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

        {/* Extra orb behind header */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[100px]"
          style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.04) 0%, transparent 70%)' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 text-center">

          {/* Status chip */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-badge-pulse" />
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-cyan-400/70">
              Live · Picsum Photos API
            </span>
          </div>

          {/* Giant editorial title */}
          <div className="mb-5">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 leading-none">
              <span className="text-7xl sm:text-8xl lg:text-9xl font-black tracking-tighter text-white/90">
                Photo
              </span>
              <span className="text-7xl sm:text-8xl lg:text-9xl font-black tracking-tighter text-gradient-cyan">
                Gallery
              </span>
            </div>
          </div>

          {/* Subtitle */}
          <p className="text-zinc-600 text-sm sm:text-base font-light max-w-sm mx-auto leading-relaxed">
            Browse 30 curated photos · search by author · save your favourites
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-cyan-500/30" />
            <div className="flex gap-1.5">
              <div className="w-1 h-1 rounded-full bg-cyan-500/40" />
              <div className="w-1 h-1 rounded-full bg-purple-500/40" />
              <div className="w-1 h-1 rounded-full bg-cyan-500/40" />
            </div>
            <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-cyan-500/30" />
          </div>
        </div>

        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/4 to-transparent" />
      </header>

      {/* ── Main ── */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">

        {/* Search */}
        <SearchBar value={searchTerm} onChange={handleSearchChange} />

        {/* Stats */}
        {!loading && !error && (
          <div className="flex items-center justify-between mb-8">
            {/* Left: photo count */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex flex-col items-center">
                <span className="text-2xl font-black text-white leading-none">
                  {filteredPhotos.length}
                </span>
                <span className="text-[9px] tracking-widest text-zinc-600 uppercase">
                  {filteredPhotos.length === 1 ? 'Photo' : 'Photos'}
                </span>
              </div>
              <div className="hidden sm:block w-[1px] h-8 bg-white/[0.06]" />
              <p className="text-zinc-500 text-sm">
                {searchTerm ? (
                  <>
                    Results for{' '}
                    <span className="text-gradient-cyan font-semibold">
                      "{searchTerm}"
                    </span>
                  </>
                ) : (
                  <span className="sm:hidden text-white font-semibold">{filteredPhotos.length} photos</span>
                )}
                {!searchTerm && (
                  <span className="hidden sm:inline text-zinc-600">All photos</span>
                )}
              </p>
            </div>

            {/* Right: favourites pill */}
            {favCount > 0 && (
              <div
                className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/8"
                style={{ backdropFilter: 'blur(12px)' }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-cyan-400">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                <span className="text-cyan-400 text-xs font-semibold">
                  {favCount} {favCount === 1 ? 'Saved' : 'Saved'}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Loader */}
        {loading && <Loader />}

        {/* Error */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-40 gap-5">
            <div className="w-20 h-20 rounded-full border border-red-500/20 bg-red-500/5 flex items-center justify-center"
              style={{ backdropFilter: 'blur(12px)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-red-400/80">
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
                <circle cx="12" cy="16.5" r="0.5" fill="currentColor" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-red-400 font-semibold text-base mb-1">Failed to load photos</p>
              <p className="text-zinc-600 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Empty search */}
        {!loading && !error && filteredPhotos.length === 0 && searchTerm && (
          <div className="flex flex-col items-center justify-center py-40 gap-5">
            <div className="w-20 h-20 rounded-full border border-white/[0.06] bg-white/[0.02] flex items-center justify-center"
              style={{ backdropFilter: 'blur(12px)' }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8 text-zinc-600">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-zinc-400 font-semibold mb-1">No results</p>
              <p className="text-zinc-600 text-sm">
                No authors match{' '}
                <span className="text-cyan-400/80">"{searchTerm}"</span>
              </p>
            </div>
          </div>
        )}

        {/* Photo grid
            Mobile  (< 768px)  → 1 column  — grid-cols-1
            Tablet  (≥ 768px)  → 2 columns — md:grid-cols-2
            Desktop (≥ 1024px) → 4 columns — lg:grid-cols-4
        */}
        {!loading && !error && filteredPhotos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourite={favourites.includes(photo.id)}
                onToggleFavourite={handleToggleFavourite}
                onPhotoClick={handlePhotoClick}
              />
            ))}
          </div>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.04] py-7">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-zinc-700 text-xs tracking-wide">
            Photos by{' '}
            <a href="https://picsum.photos" target="_blank" rel="noopener noreferrer"
              className="text-cyan-700 hover:text-cyan-400 transition-colors duration-200">
              Picsum Photos
            </a>
          </span>
          <span className="text-zinc-800 text-xs">
            Built with React 19 · Vite · Tailwind CSS
          </span>
        </div>
      </footer>
      {/* ── Photo Detail Modal ── */}
      {selectedPhoto && (
        <PhotoModal
          photo={selectedPhoto}
          isFavourite={favourites.includes(selectedPhoto.id)}
          onToggleFavourite={handleToggleFavourite}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}

export default Gallery;
