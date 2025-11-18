import { describe, it, expect, beforeEach, vi } from 'vitest';
import { saveCycleData, loadCycleData, clearCycleData } from './storage';
import { CycleData } from '../types/cycle';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock,
});

describe('storage utilities', () => {
  beforeEach(() => {
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  describe('saveCycleData', () => {
    it('should save cycle data to localStorage', () => {
      const data: CycleData = {
        lmp: new Date('2025-01-01'),
        cycleLength: 28,
        periodDuration: 5,
        ovulationDay: 14,
      };

      saveCycleData(data);

      const saved = localStorage.getItem('elixion_cycle_data');
      expect(saved).toBeTruthy();

      const parsed = JSON.parse(saved!);
      expect(parsed.cycleLength).toBe(28);
      expect(parsed.periodDuration).toBe(5);
      expect(parsed.ovulationDay).toBe(14);
    });

    it('should handle save errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      // Mock setItem to throw an error
      const originalSetItem = localStorage.setItem;
      localStorage.setItem = vi.fn(() => {
        throw new Error('Storage full');
      });

      const data: CycleData = {
        lmp: new Date('2025-01-01'),
        cycleLength: 28,
      };

      expect(() => saveCycleData(data)).not.toThrow();
      expect(consoleSpy).toHaveBeenCalled();

      localStorage.setItem = originalSetItem;
      consoleSpy.mockRestore();
    });
  });

  describe('loadCycleData', () => {
    it('should load cycle data from localStorage', () => {
      const data: CycleData = {
        lmp: new Date('2025-01-01'),
        cycleLength: 28,
        periodDuration: 5,
        ovulationDay: 14,
      };

      saveCycleData(data);
      const loaded = loadCycleData();

      expect(loaded).toBeTruthy();
      expect(loaded?.cycleLength).toBe(28);
      expect(loaded?.periodDuration).toBe(5);
      expect(loaded?.ovulationDay).toBe(14);
      expect(loaded?.lmp).toBeInstanceOf(Date);
    });

    it('should return null if no data exists', () => {
      const loaded = loadCycleData();
      expect(loaded).toBeNull();
    });

    it('should handle load errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      // Set invalid JSON
      localStorage.setItem('elixion_cycle_data', 'invalid json');

      const loaded = loadCycleData();
      expect(loaded).toBeNull();
      expect(consoleSpy).toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe('clearCycleData', () => {
    it('should clear cycle data from localStorage', () => {
      const data: CycleData = {
        lmp: new Date('2025-01-01'),
        cycleLength: 28,
      };

      saveCycleData(data);
      expect(localStorage.getItem('elixion_cycle_data')).toBeTruthy();

      clearCycleData();
      expect(localStorage.getItem('elixion_cycle_data')).toBeNull();
    });

    it('should handle clear errors gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      // Mock removeItem to throw an error
      const originalRemoveItem = localStorage.removeItem;
      localStorage.removeItem = vi.fn(() => {
        throw new Error('Cannot remove');
      });

      expect(() => clearCycleData()).not.toThrow();
      expect(consoleSpy).toHaveBeenCalled();

      localStorage.removeItem = originalRemoveItem;
      consoleSpy.mockRestore();
    });
  });
});
