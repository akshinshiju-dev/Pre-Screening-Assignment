import { useState, useEffect } from 'react';

const API_URL = 'https://picsum.photos/v2/list?limit=30';

/**
 * useFetchPhotos — Custom hook that owns all data-fetching logic.
 *
 * The Gallery component calls this hook instead of fetching directly,
 * keeping the UI layer clean and the fetching logic independently testable.
 *
 * Returns:
 *   { photos, loading, error }
 *
 * Error handling:
 *   • Non-2xx HTTP → throws with the status code message
 *   • Network failure → caught and stored in `error`
 *   • isMounted flag prevents setState calls after unmount
 */
function useFetchPhotos() {
  const [photos, setPhotos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    // Prevent state updates after component unmounts (strict mode / navigation)
    let isMounted = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(API_URL);
        if (!res.ok) {
          throw new Error(`Network response was not ok (HTTP ${res.status})`);
        }
        const data = await res.json();
        if (isMounted) setPhotos(data);
      } catch (err) {
        if (isMounted) {
          setError(err.message ?? 'Something went wrong. Please try again.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();
    return () => { isMounted = false; };
  }, []); // Run once on mount only

  return { photos, loading, error };
}

export default useFetchPhotos;
