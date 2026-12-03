import { useState, useEffect, useCallback } from 'react';

interface FavoriteItem {
  title: string;
  url: string;
  timestamp: number;
}

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('bizerra-favorites');
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch {
      // Ignore parsing errors
    }
  }, []);

  const addFavorite = useCallback((title: string, url: string) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.url === url);
      if (exists) return prev;
      const newFav = { title, url, timestamp: Date.now() };
      const updated = [...prev, newFav];
      localStorage.setItem('bizerra-favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const removeFavorite = useCallback((url: string) => {
    setFavorites(prev => {
      const updated = prev.filter(f => f.url !== url);
      localStorage.setItem('bizerra-favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleFavorite = useCallback((title: string, url: string) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.url === url);
      let updated: FavoriteItem[];
      if (exists) {
        updated = prev.filter(f => f.url !== url);
      } else {
        updated = [...prev, { title, url, timestamp: Date.now() }];
      }
      localStorage.setItem('bizerra-favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback((url: string) => {
    return favorites.some(f => f.url === url);
  }, [favorites]);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    localStorage.removeItem('bizerra-favorites');
  }, []);

  return { favorites, addFavorite, removeFavorite, toggleFavorite, isFavorite, clearFavorites };
};

export default useFavorites;