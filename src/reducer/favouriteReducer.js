/**
 * favouriteReducer
 *
 * Manages the favourites list as an array of photo ID strings.
 *
 * State shape: string[]
 *
 * Actions:
 *   { type: 'ADD_FAVOURITE',    payload: id }
 *   { type: 'REMOVE_FAVOURITE', payload: id }
 *
 * Why useReducer?
 *   Named action types make the state transitions explicit and
 *   easy to explain in a 5-minute screen recording. Each case
 *   is a pure function — no side effects, fully predictable.
 */
export function favouriteReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE':
      // Guard: never store duplicate IDs
      if (state.includes(action.payload)) return state;
      return [...state, action.payload];

    case 'REMOVE_FAVOURITE':
      return state.filter((id) => id !== action.payload);

    default:
      return state;
  }
}

// ── localStorage persistence helpers ──────────────────────────────────────────

const STORAGE_KEY = 'photo_gallery_favourites';

/**
 * loadFavourites
 * Passed as the 3rd argument (initializer) to useReducer so React
 * reads from localStorage synchronously before the very first render —
 * no flickering of heart states on page load.
 */
export function loadFavourites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return []; // Silently fail (private browsing / storage quota)
  }
}

/**
 * saveFavourites
 * Called inside a useEffect in Gallery whenever favourites changes.
 */
export function saveFavourites(favourites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  } catch {
    // Silently ignore storage errors
  }
}
