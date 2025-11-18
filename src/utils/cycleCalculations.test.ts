import { describe, it, expect } from 'vitest';
import { calculateCycleInfo, formatDateForInput, formatDateReadable } from './cycleCalculations';
import { CycleData } from '../types/cycle';

describe('calculateCycleInfo', () => {
  it('should calculate next period date correctly', () => {
    const data: CycleData = {
      lmp: new Date('2025-01-01'),
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    expect(result.nextPeriodDate.toISOString().split('T')[0]).toBe('2025-01-29');
  });

  it('should calculate ovulation date with default ovulation day', () => {
    const data: CycleData = {
      lmp: new Date('2025-01-01'),
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    // Ovulation is 14 days before next period (day 15 of cycle)
    expect(result.ovulationDate.toISOString().split('T')[0]).toBe('2025-01-15');
  });

  it('should calculate ovulation date with custom ovulation day', () => {
    const data: CycleData = {
      lmp: new Date('2025-01-01'),
      cycleLength: 30,
      ovulationDay: 16,
    };

    const result = calculateCycleInfo(data);
    // Ovulation is 16 days before next period (day 15 of cycle for 30-day cycle)
    expect(result.ovulationDate.toISOString().split('T')[0]).toBe('2025-01-15');
  });

  it('should calculate fertile window correctly', () => {
    const data: CycleData = {
      lmp: new Date('2025-01-01'),
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    // Fertile window is 5 days before ovulation to 1 day after
    expect(result.fertileWindowStart.toISOString().split('T')[0]).toBe('2025-01-10');
    expect(result.fertileWindowEnd.toISOString().split('T')[0]).toBe('2025-01-16');
  });

  it('should calculate current cycle day correctly', () => {
    const today = new Date();
    const lmp = new Date(today);
    lmp.setDate(lmp.getDate() - 10); // 10 days ago

    const data: CycleData = {
      lmp,
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    expect(result.currentCycleDay).toBe(11); // Day 11 of cycle
  });

  it('should calculate days until next period correctly', () => {
    const today = new Date();
    const lmp = new Date(today);
    lmp.setDate(lmp.getDate() - 20); // 20 days ago

    const data: CycleData = {
      lmp,
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    expect(result.daysUntilNextPeriod).toBe(8); // 8 days until next period
  });

  it('should handle edge case when cycle day would be 0 or negative', () => {
    const today = new Date();
    const lmp = new Date(today);

    const data: CycleData = {
      lmp,
      cycleLength: 28,
    };

    const result = calculateCycleInfo(data);
    expect(result.currentCycleDay).toBeGreaterThanOrEqual(1);
  });
});

describe('formatDateForInput', () => {
  it('should format date in YYYY-MM-DD format', () => {
    const date = new Date('2025-01-15');
    const formatted = formatDateForInput(date);
    expect(formatted).toBe('2025-01-15');
  });

  it('should pad single digit months and days', () => {
    const date = new Date('2025-03-05');
    const formatted = formatDateForInput(date);
    expect(formatted).toBe('2025-03-05');
  });
});

describe('formatDateReadable', () => {
  it('should format date in readable format', () => {
    const date = new Date('2025-01-15');
    const formatted = formatDateReadable(date);
    expect(formatted).toContain('January');
    expect(formatted).toContain('15');
    expect(formatted).toContain('2025');
  });
});
