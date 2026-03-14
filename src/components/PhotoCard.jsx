import { useState } from 'react';

/**
 * PhotoCard — Glassmorphism card that triggers the detail modal on click.
 *
 * Clicking anywhere on the image area opens the PhotoModal.
 * The heart button in the footer is a separate action (stops propagation).
 *
 * Props:
 *   photo             { id, author, width, height, download_url }
 *   isFavourite       boolean
 *   onToggleFavourite (id) => void
 *   onPhotoClick      (photo) => void  ← opens the detail modal
 */
function PhotoCard({ photo, isFavourite, onToggleFavourite, onPhotoClick }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError]   = useState(false);
  const [popping, setPopping]     = useState(false);

  const thumbUrl = `https://picsum.photos/id/${photo.id}/400/300`;

  function handleHeart(e) {
    e.stopPropagation(); // don't bubble to card click → modal
    setPopping(true);
    onToggleFavourite(photo.id);
  }

  function handleCardClick() {
    onPhotoClick(photo);  // open detail modal
  }

  return (
    <article
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleCardClick()}
      aria-label={`View details for photo by ${photo.author}`}
      className={`group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-400 ease-out hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/60 ${
        isFavourite ? 'glass-card-fav' : 'glass-card hover:shadow-cyan-500/10'
      }`}
    >
      {/* ── Image ──────────────────────────────────────────────────────── */}
      <div className="relative w-full h-52 overflow-hidden">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 animate-shimmer" />
        )}

        {imgError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-900 text-zinc-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span className="text-[11px]">Unavailable</span>
          </div>
        )}

        {!imgError && (
          <img
            src={thumbUrl}
            alt={`Photo by ${photo.author}`}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => { setImgLoaded(true); setImgError(true); }}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.08] ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* "View" hint shown on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 border border-white/15 backdrop-blur-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="w-4 h-4 text-white/80">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="text-white/90 text-xs font-semibold">View Details</span>
          </div>
        </div>

        {/* Author inside image — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 px-4 pb-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350 ease-out pointer-events-none">
          <p className="text-[9px] tracking-[0.2em] uppercase font-semibold text-cyan-400/80 mb-0.5">Author</p>
          <p className="text-sm font-semibold text-white/95 truncate drop-shadow-lg">{photo.author}</p>
        </div>

        {/* Favourite dot badge */}
        {isFavourite && (
          <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-cyan-400 animate-badge-pulse" />
        )}

        {/* Heart button inside image (visible on hover) */}
        <button
          type="button"
          onClick={handleHeart}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`absolute top-3 left-3 w-9 h-9 flex items-center justify-center rounded-full backdrop-blur-sm border opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-auto ${
            isFavourite
              ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
              : 'bg-black/30 border-white/15 text-white/70 hover:bg-white/15'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={isFavourite ? 0 : 1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            onAnimationEnd={() => setPopping(false)}
            className={`w-4 h-4 ${popping ? 'animate-heart-pop' : ''}`}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* ── Footer bar ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.05]">
        <div className="min-w-0 flex-1">
          <p className="text-[9px] tracking-[0.18em] uppercase text-cyan-500/50 font-semibold mb-0.5">Author</p>
          <p className="text-sm font-medium text-zinc-200 truncate">{photo.author}</p>
        </div>

        <button
          type="button"
          onClick={handleHeart}
          aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`flex-shrink-0 ml-3 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 ${
            isFavourite
              ? 'text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20'
              : 'text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.06]'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={isFavourite ? 0 : 1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default PhotoCard;
