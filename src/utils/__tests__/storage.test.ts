import { getHistory, saveToHistory, clearHistory } from '../storage';
import { Generation } from '@/types';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};

// @ts-ignore
global.localStorage = localStorageMock;

// Mock window object
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('storage', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
  });

  describe('getHistory', () => {
    it('should return empty array when no history exists', () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = getHistory();
      expect(result).toEqual([]);
    });

    it('should return parsed history when it exists', () => {
      const mockHistory: Generation[] = [
        {
          id: '1',
          imageUrl: 'test.jpg',
          prompt: 'test prompt',
          style: 'Editorial',
          createdAt: '2023-01-01T00:00:00.000Z',
        },
      ];

      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockHistory));

      const result = getHistory();
      expect(result).toEqual(mockHistory);
    });

    it('should return empty array when JSON parsing fails', () => {
      localStorageMock.getItem.mockReturnValue('invalid json');

      const result = getHistory();
      expect(result).toEqual([]);
    });
  });

  describe('saveToHistory', () => {
    it('should save new generation to history', () => {
      const generation: Generation = {
        id: '1',
        imageUrl: 'test.jpg',
        prompt: 'test prompt',
        style: 'Editorial',
        createdAt: '2023-01-01T00:00:00.000Z',
      };

      localStorageMock.getItem.mockReturnValue('[]');

      saveToHistory(generation);

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'ai-studio-history',
        JSON.stringify([generation])
      );
    });

    it('should limit history to 5 items', () => {
      const existingHistory: Generation[] = Array.from(
        { length: 5 },
        (_, i) => ({
          id: String(i),
          imageUrl: `test${i}.jpg`,
          prompt: `test prompt ${i}`,
          style: 'Editorial' as const,
          createdAt: '2023-01-01T00:00:00.000Z',
        })
      );

      const newGeneration: Generation = {
        id: 'new',
        imageUrl: 'new.jpg',
        prompt: 'new prompt',
        style: 'Streetwear',
        createdAt: '2023-01-02T00:00:00.000Z',
      };

      localStorageMock.getItem.mockReturnValue(JSON.stringify(existingHistory));

      saveToHistory(newGeneration);

      const expectedHistory = [newGeneration, ...existingHistory.slice(0, 4)];
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'ai-studio-history',
        JSON.stringify(expectedHistory)
      );
    });
  });

  describe('clearHistory', () => {
    it('should remove history from localStorage', () => {
      clearHistory();

      expect(localStorageMock.removeItem).toHaveBeenCalledWith(
        'ai-studio-history'
      );
    });
  });
});
