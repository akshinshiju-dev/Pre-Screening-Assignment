/**
 * Loader — Tri-ring glassmorphism spinner with animated rings.
 */
function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-52 gap-7">
      {/* Tri-ring spinner */}
      <div className="relative w-20 h-20">
        {/* Outer slow ring */}
        <div className="absolute inset-0 rounded-full border border-cyan-500/15 animate-spin-smooth" style={{ animationDuration: '3s' }} />
        {/* Mid fast ring */}
        <div className="absolute inset-2 rounded-full border border-transparent border-t-cyan-400/60 border-r-purple-500/30 animate-spin-smooth" style={{ animationDuration: '1.2s' }} />
        {/* Inner fastest dash */}
        <div className="absolute inset-4 rounded-full border border-transparent border-t-purple-400/80 animate-spin-smooth" style={{ animationDuration: '0.7s', animationDirection: 'reverse' }} />
        {/* Center glow dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-cyan-400/60" style={{ boxShadow: '0 0 12px 4px rgba(34,211,238,0.25)' }} />
        </div>
      </div>
      <div className="text-center space-y-1">
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gradient-cyan">
          Loading
        </p>
        <p className="text-zinc-700 text-xs">Fetching photos from Picsum API…</p>
      </div>
    </div>
  );
}

export default Loader;
