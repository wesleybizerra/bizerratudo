import { useState, useEffect, useCallback } from 'react';

interface HistoryItem {
  title: string;
  url: string;
  timestamp: number;
}

export const useHistory = () => {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('bizerra-history');
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch {
      // Ignore parsing errors
    }
  }, []);

  const addToHistory = useCallback((title: string, url: string) => {
    setHistory(prev => {
      // Remove if already exists
      const filtered = prev.filter(h => h.url !== url);
      // Add to beginning
      const newItem = { title, url, timestamp: Date.now() };
      const updated = [newItem, ...filtered].slice(0, 20); // Keep only last 20
      localStorage.setItem('bizerra-history', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem('bizerra-history');
  }, []);

  return { history, addToHistory, clearHistory };
};

export default useHistory;