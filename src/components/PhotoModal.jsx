import { useEffect } from 'react';

/**
 * PhotoModal — Full-screen immersive photo viewer.
 *
 * Design (completely different from previous versions):
 *   Inspired by iOS Photos / macOS Quick Look:
 *   • The selected photo fills the FULL background (blurred + darkened)
 *   • In the centre the photo is displayed crisp with object-contain
 *   • A frosted-glass BOTTOM DRAWER holds all metadata + actions
 *   • A slim TOP BAR shows the title + close button
 *
 * Props:
 *   photo             { id, author, width, height, download_url }
 *   isFavourite       boolean
 *   onToggleFavourite (id) => void
 *   onClose           () => void
 */
function PhotoModal({ photo, isFavourite, onToggleFavourite, onClose }) {
  const largeUrl    = `https://picsum.photos/id/${photo.id}/1000/700`;
  const blurBgUrl   = `https://picsum.photos/id/${photo.id}/400/300`;
  const megapixels  = ((photo.width * photo.height) / 1_000_000).toFixed(1);
  const ratio       = (photo.width / photo.height).toFixed(2);
  const avatarLetter = photo.author.charAt(0).toUpperCase();

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing photo by ${photo.author}`}
      className="modal-backdrop-in fixed inset-0 z-50 flex flex-col"
    >

      {/* ── Background: blurred version of the photo ───────────────────────── */}
      <div className="absolute inset-0">
        <img
          src={blurBgUrl}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay + blur on top of the BG image */}
        <div className="absolute inset-0 backdrop-blur-3xl" style={{ background: 'rgba(2,2,8,0.78)' }} />
      </div>

      {/* ── Top bar ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 flex items-center justify-between px-5 py-4"
        style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/* Logo / title */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg,#22d3ee,#818cf8)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} className="w-4 h-4">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
          <span className="text-white/80 text-sm font-semibold tracking-wide">Photo Detail</span>
        </div>

        {/* Right side: photo ID chip + close */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/10 bg-white/5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            <span className="text-[10px] font-mono text-zinc-400">ID {photo.id}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.07] hover:bg-white/15 border border-white/10 text-zinc-400 hover:text-white transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Photo area — fills remaining space above drawer ─────────────────── */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6 overflow-hidden" onClick={onClose}>
        {/* Card frame around the crisp photo */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-full max-h-full rounded-2xl overflow-hidden shadow-2xl"
          style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.7)' }}
        >
          <img
            src={largeUrl}
            alt={`Photo by ${photo.author}`}
            className="block max-w-full"
            style={{ maxHeight: 'calc(100vh - 360px)', objectFit: 'contain' }}
          />
        </div>

        {/* Click outside hint */}
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/20 text-[10px] tracking-widest select-none pointer-events-none">
          CLICK OUTSIDE IMAGE TO CLOSE
        </p>
      </div>

      {/* ── Bottom drawer ──────────────────────────────────────────────────── */}
      <div
        className="relative z-10 w-full"
        style={{
          background: 'rgba(8,8,20,0.82)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        {/* Drag handle pill */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-white/15" />
        </div>

        <div className="max-w-3xl mx-auto px-5 pb-6 pt-3">

          {/* Author row */}
          <div className="flex items-center gap-4 mb-5">
            {/* Avatar */}
            <div
              className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-lg font-black text-white shadow-lg"
              style={{ background: 'linear-gradient(135deg,#22d3ee 0%,#818cf8 60%,#c084fc 100%)' }}
            >
              {avatarLetter}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] tracking-[0.22em] uppercase text-cyan-500/60 font-semibold">Photographer</p>
              <h2 className="text-base font-bold text-white truncate">{photo.author}</h2>
            </div>
            {/* Favourite pill */}
            <button
              type="button"
              onClick={() => onToggleFavourite(photo.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-sm font-semibold transition-all duration-250 ${
                isFavourite
                  ? 'bg-cyan-500/15 border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/25'
                  : 'bg-white/[0.05] border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill={isFavourite ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={isFavourite ? 0 : 2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              {isFavourite ? 'Saved' : 'Save'}
            </button>
          </div>

          {/* Stats strip */}
          <div className="flex items-stretch gap-3 mb-5">
            {[
              { label: 'Width',      value: photo.width.toLocaleString(), unit: 'px',  color: '#22d3ee' },
              { label: 'Height',     value: photo.height.toLocaleString(), unit: 'px', color: '#818cf8' },
              { label: 'Ratio',      value: ratio,                         unit: ':1', color: '#c084fc' },
              { label: 'Megapixels', value: megapixels,                    unit: 'MP', color: '#34d399' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 flex flex-col items-center justify-center gap-0.5 py-3 rounded-xl border border-white/[0.05] bg-white/[0.03]"
              >
                <span className="text-base font-black leading-none" style={{ color: stat.color }}>
                  {stat.value}
                </span>
                <span className="text-[9px] text-zinc-700 font-semibold tracking-wider">{stat.unit}</span>
                <span className="text-[8px] text-zinc-700 tracking-widest uppercase">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Download button */}
          <a
            href={photo.download_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-3 py-3.5 rounded-2xl font-semibold text-sm text-white transition-all duration-300 hover:opacity-90"
            style={{ background: 'linear-gradient(90deg, #0891b2 0%, #4f46e5 50%, #7c3aed 100%)' }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="w-4 h-4">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            View Full Resolution · {photo.width} × {photo.height}
          </a>
        </div>
      </div>
    </div>
  );
}

export default PhotoModal;
