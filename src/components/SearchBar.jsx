/**
 * SearchBar — Full-width glassmorphism search input.
 *
 * Props:
 *   value    — controlled string (from Gallery)
 *   onChange — useCallback'd handler (from Gallery)
 */
function SearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-10">
      <div className="relative search-glass rounded-2xl">

        {/* Search icon */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 transition-colors duration-300"
          style={{ color: value ? 'rgba(34,211,238,0.6)' : undefined }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          id="search-input"
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Search by author name…"
          autoComplete="off"
          spellCheck={false}
          className="w-full pl-12 pr-12 py-4 bg-transparent text-white placeholder-zinc-700 text-sm focus:outline-none rounded-2xl"
        />

        {/* Keyboard shortcut hint when empty */}
        {!value && (
          <div className="absolute right-5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded text-[10px] text-zinc-700 border border-zinc-800 font-mono">
              /
            </kbd>
          </div>
        )}

        {/* Clear button */}
        {value && (
          <button
            type="button"
            onClick={() => onChange({ target: { value: '' } })}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/[0.06] hover:bg-cyan-500/20 text-zinc-500 hover:text-cyan-300 transition-all duration-200"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3 h-3">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
