import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@nabawi_progress';

export interface UserProgress {
  xp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
  completedChapters: string[];
  chapterProgress: Record<string, number>; // chapterId -> last page read
  badges: string[];
}

const defaultProgress: UserProgress = {
  xp: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
  lastActivityDate: null,
  completedChapters: [],
  chapterProgress: {},
  badges: [],
};

// Badge definitions
export const BADGES = [
  { id: 'hira_hero', title: 'Hira-helt', titleEn: 'Hira Hero', description: 'Fullfør de 5 første kapitlene', icon: '⭐', requirement: 5 },
  { id: 'badr_warrior', title: 'Badr-deltaker', titleEn: 'Badr Participant', description: 'Fullfør alle kampkapitlene', icon: '⚔️', requirement: 0 },
  { id: 'knowledge_seeker', title: 'Kunnskapens søker', titleEn: 'Knowledge Seeker', description: '30 dagers streak', icon: '📚', requirement: 30 },
  { id: 'storyteller', title: 'Historieforteller', titleEn: 'Storyteller', description: 'Fullfør alle 30 kapitlene', icon: '🏆', requirement: 30 },
  { id: 'first_step', title: 'Første steg', titleEn: 'First Step', description: 'Fullfør ditt første kapittel', icon: '🌟', requirement: 1 },
  { id: 'week_streak', title: 'En uke på rad', titleEn: 'Week Streak', description: '7 dagers streak', icon: '🔥', requirement: 7 },
  { id: 'hijra_complete', title: 'Hijra fullført', titleEn: 'Hijra Complete', description: 'Fullfør alle kapitlene om Hijra', icon: '🕌', requirement: 0 },
  { id: 'scholar', title: 'Lærd', titleEn: 'Scholar', description: 'Nå nivå 10', icon: '🎓', requirement: 10 },
] as const;

const XP_PER_CHAPTER = 50;
const XP_PER_LEVEL = 500;
const STREAK_BONUS_XP = 25;

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored) {
        try {
          setProgress({ ...defaultProgress, ...JSON.parse(stored) });
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const saveProgress = useCallback(async (updated: UserProgress) => {
    setProgress(updated);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, []);

  const updatePageProgress = useCallback((chapterId: string, pageNumber: number) => {
    setProgress((prev) => {
      const updated = {
        ...prev,
        chapterProgress: { ...prev.chapterProgress, [chapterId]: pageNumber },
      };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const completeChapter = useCallback((chapterId: string) => {
    setProgress((prev) => {
      if (prev.completedChapters.includes(chapterId)) return prev;

      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

      let newStreak = prev.currentStreak;
      if (prev.lastActivityDate === yesterday) {
        newStreak += 1;
      } else if (prev.lastActivityDate !== today) {
        newStreak = 1;
      }

      const newXP = prev.xp + XP_PER_CHAPTER + (newStreak >= 7 ? STREAK_BONUS_XP : 0);
      const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
      const completedChapters = [...prev.completedChapters, chapterId];

      // Check for new badges
      const newBadges = [...prev.badges];
      if (completedChapters.length >= 1 && !newBadges.includes('first_step')) {
        newBadges.push('first_step');
      }
      if (completedChapters.length >= 5 && !newBadges.includes('hira_hero')) {
        newBadges.push('hira_hero');
      }
      if (completedChapters.length >= 30 && !newBadges.includes('storyteller')) {
        newBadges.push('storyteller');
      }
      if (newStreak >= 7 && !newBadges.includes('week_streak')) {
        newBadges.push('week_streak');
      }
      if (newStreak >= 30 && !newBadges.includes('knowledge_seeker')) {
        newBadges.push('knowledge_seeker');
      }
      if (newLevel >= 10 && !newBadges.includes('scholar')) {
        newBadges.push('scholar');
      }

      const updated: UserProgress = {
        ...prev,
        xp: newXP,
        level: newLevel,
        currentStreak: newStreak,
        longestStreak: Math.max(prev.longestStreak, newStreak),
        lastActivityDate: today,
        completedChapters,
        badges: newBadges,
      };

      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { progress, loaded, updatePageProgress, completeChapter };
}
