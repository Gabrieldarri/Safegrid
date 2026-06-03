import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'guide_bookmarks';

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && mounted.current) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setBookmarkedIds(parsed);
        }
      } catch {}
    }
    load();
    return () => { mounted.current = false; };
  }, []);

  function toggleBookmark(id: string) {
    setBookmarkedIds((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((b) => b !== id)
        : [...prev, id];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  }

  function isBookmarked(id: string) {
    return bookmarkedIds.includes(id);
  }

  return { toggleBookmark, isBookmarked };
}
