import { CycleData } from '../types/cycle';

const STORAGE_KEY = 'elixion_cycle_data';

/**
 * Saves cycle data to localStorage
 */
export function saveCycleData(data: CycleData): void {
  try {
    const serializedData = JSON.stringify({
      ...data,
      lmp: data.lmp.toISOString(),
    });
    localStorage.setItem(STORAGE_KEY, serializedData);
  } catch (error) {
    console.error('Failed to save cycle data:', error);
  }
}

/**
 * Loads cycle data from localStorage
 */
export function loadCycleData(): CycleData | null {
  try {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    if (!serializedData) {
      return null;
    }

    const data = JSON.parse(serializedData);
    return {
      ...data,
      lmp: new Date(data.lmp),
    };
  } catch (error) {
    console.error('Failed to load cycle data:', error);
    return null;
  }
}

/**
 * Clears cycle data from localStorage
 */
export function clearCycleData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear cycle data:', error);
  }
}
