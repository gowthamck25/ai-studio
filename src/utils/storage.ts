import { Generation, MAX_HISTORY_ITEMS } from '@/types';

const STORAGE_KEY = 'ai-studio-history';

export const getHistory = (): Generation[] => {
  if (typeof window === 'undefined') return [];

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to parse history from localStorage:', error);
    return [];
  }
};

export const saveToHistory = (generation: Generation): void => {
  if (typeof window === 'undefined') return;

  try {
    const history = getHistory();

    // Remove if already exists (to avoid duplicates)
    const filteredHistory = history.filter((item) => item.id !== generation.id);

    // Add to beginning and limit to MAX_HISTORY_ITEMS
    const newHistory = [generation, ...filteredHistory].slice(
      0,
      MAX_HISTORY_ITEMS
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const clearHistory = (): void => {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};
