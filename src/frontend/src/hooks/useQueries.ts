import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

// Local type definitions since backend no longer provides these
export type ReactionType = 'fire' | 'tiger' | 'sleep';

export interface GalleryItem {
  id: string;
  imageUrl: string;
  timestamp: number;
}

export interface Confession {
  id: string;
  message: string;
  timestamp: number;
}

export interface LeaderboardEntry {
  id: string;
  points: number;
  lastUpdated: number;
}

// Mock data storage using localStorage
const STORAGE_KEYS = {
  day1Poll: 'offscript-day1-poll',
  day1Reactions: 'offscript-day1-reactions',
  day2Roaster: 'offscript-day2-roaster',
  day2Reactions: 'offscript-day2-reactions',
  leaderboard: 'offscript-leaderboard',
  gallery: 'offscript-gallery',
  confessions: 'offscript-confessions',
};

// Helper to get from localStorage
function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

// Helper to save to localStorage
function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function useVoteDay1Overpack() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const current = getFromStorage(STORAGE_KEYS.day1Poll, 0);
      saveToStorage(STORAGE_KEYS.day1Poll, current + 1);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['day1-poll'] });
    },
  });
}

export function useReactDay1() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reaction: ReactionType) => {
      const reactions = getFromStorage(STORAGE_KEYS.day1Reactions, { fire: 0, tiger: 0, sleep: 0 });
      reactions[reaction] = (reactions[reaction] || 0) + 1;
      saveToStorage(STORAGE_KEYS.day1Reactions, reactions);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['day1-reactions'] });
    },
  });
}

export function useVoteDay2Roaster() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const current = getFromStorage(STORAGE_KEYS.day2Roaster, 0);
      saveToStorage(STORAGE_KEYS.day2Roaster, current + 1);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['day2-roaster'] });
    },
  });
}

export function useReactDay2() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (reaction: ReactionType) => {
      const reactions = getFromStorage(STORAGE_KEYS.day2Reactions, { fire: 0, tiger: 0, sleep: 0 });
      reactions[reaction] = (reactions[reaction] || 0) + 1;
      saveToStorage(STORAGE_KEYS.day2Reactions, reactions);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['day2-reactions'] });
    },
  });
}

export function useLeaderboard() {
  const { isFetching } = useActor();

  return useQuery<LeaderboardEntry[]>({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      // Mock leaderboard data
      const stored = getFromStorage<LeaderboardEntry[]>(STORAGE_KEYS.leaderboard, [
        { id: 'entry-001', points: 450, lastUpdated: Date.now() },
        { id: 'entry-002', points: 380, lastUpdated: Date.now() },
        { id: 'entry-003', points: 320, lastUpdated: Date.now() },
        { id: 'entry-004', points: 290, lastUpdated: Date.now() },
        { id: 'entry-005', points: 250, lastUpdated: Date.now() },
      ]);
      return stored;
    },
    enabled: !isFetching,
    refetchInterval: 10000,
  });
}

export function useGalleryItems() {
  const { isFetching } = useActor();

  return useQuery<GalleryItem[]>({
    queryKey: ['gallery'],
    queryFn: async () => {
      // Mock gallery data
      const stored = getFromStorage<GalleryItem[]>(STORAGE_KEYS.gallery, []);
      return stored;
    },
    enabled: !isFetching,
    refetchInterval: 15000,
  });
}

export function useConfessions() {
  const { isFetching } = useActor();

  return useQuery<Confession[]>({
    queryKey: ['confessions'],
    queryFn: async () => {
      const stored = getFromStorage<Confession[]>(STORAGE_KEYS.confessions, []);
      return stored;
    },
    enabled: !isFetching,
    refetchInterval: 10000,
  });
}

export function useSubmitConfession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, message }: { id: string; message: string }) => {
      if (!message.trim()) throw new Error('Message cannot be empty');
      if (message.length > 500) throw new Error('Message too long');
      
      const confessions = getFromStorage<Confession[]>(STORAGE_KEYS.confessions, []);
      const newConfession: Confession = {
        id,
        message: message.trim(),
        timestamp: Date.now(),
      };
      confessions.unshift(newConfession);
      saveToStorage(STORAGE_KEYS.confessions, confessions);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['confessions'] });
    },
  });
}
