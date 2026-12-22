import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'google-dorks-history';
const MAX_ITEMS = 100;

const normalize = (item) => {
  if (!item || typeof item.query !== 'string' || !item.query.trim()) return null;
  return {
    id: String(item.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
    query: item.query.trim(),
    url: typeof item.url === 'string' ? item.url : '',
    timestamp: typeof item.timestamp === 'string' ? item.timestamp : new Date().toISOString(),
  };
};

export function useSearchHistory() {
  const [history, setHistory] = useLocalStorage(STORAGE_KEY, []);

  const addToHistory = useCallback(
    (item) => {
      const entry = normalize(item);
      if (!entry) return;
      setHistory((prev) => {
        const safe = Array.isArray(prev) ? prev : [];
        return [entry, ...safe.filter((it) => it.query !== entry.query)].slice(0, MAX_ITEMS);
      });
    },
    [setHistory],
  );

  const deleteItem = useCallback(
    (id) => setHistory((prev) => (Array.isArray(prev) ? prev.filter((it) => it.id !== id) : [])),
    [setHistory],
  );

  const clearHistory = useCallback(() => setHistory([]), [setHistory]);

  const importHistory = useCallback(
    (items) => {
      if (!Array.isArray(items)) return 0;
      const cleaned = items.map(normalize).filter(Boolean).slice(0, MAX_ITEMS);
      setHistory(cleaned);
      return cleaned.length;
    },
    [setHistory],
  );

  const exportHistory = useCallback(() => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `dorks-lab-historial-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [history]);

  return {
    history: Array.isArray(history) ? history : [],
    addToHistory,
    deleteItem,
    clearHistory,
    importHistory,
    exportHistory,
  };
}
