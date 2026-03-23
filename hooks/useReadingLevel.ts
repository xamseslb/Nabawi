import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ReadingLevel = 'barn' | 'voksen';

const STORAGE_KEY = '@nabawi_reading_level';

export function useReadingLevel() {
  const [level, setLevel] = useState<ReadingLevel>('barn');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored === 'barn' || stored === 'voksen') {
        setLevel(stored);
      }
      setLoaded(true);
    });
  }, []);

  const toggleLevel = useCallback(() => {
    setLevel((prev) => {
      const next = prev === 'barn' ? 'voksen' : 'barn';
      AsyncStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const setReadingLevel = useCallback((newLevel: ReadingLevel) => {
    setLevel(newLevel);
    AsyncStorage.setItem(STORAGE_KEY, newLevel);
  }, []);

  return { level, toggleLevel, setReadingLevel, loaded };
}
