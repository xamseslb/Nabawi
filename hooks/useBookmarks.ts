import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@nabawi_bookmarks';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) {
        try {
          setBookmarks(JSON.parse(stored));
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const toggleBookmark = useCallback((chapterId: string) => {
    setBookmarks((prev) => {
      const updated = prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId];
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isBookmarked = useCallback(
    (chapterId: string) => bookmarks.includes(chapterId),
    [bookmarks]
  );

  return { bookmarks, toggleBookmark, isBookmarked, loaded };
}
