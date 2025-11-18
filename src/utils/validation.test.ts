import { describe, it, expect } from 'vitest';
import { validateCycleData } from './validation';
import { CycleFormData } from '../types/cycle';

describe('validateCycleData', () => {
  it('should validate correct data', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(true);
    expect(Object.keys(result.errors).length).toBe(0);
  });

  it('should require LMP date', () => {
    const formData: CycleFormData = {
      lmpDate: '',
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.lmpDate).toBeDefined();
  });

  it('should reject future LMP dates', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const formData: CycleFormData = {
      lmpDate: futureDate.toISOString().split('T')[0],
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.lmpDate).toBe('LMP date cannot be in the future');
  });

  it('should reject LMP dates more than 1 year in the past', () => {
    const oldDate = new Date();
    oldDate.setFullYear(oldDate.getFullYear() - 2);
    const formData: CycleFormData = {
      lmpDate: oldDate.toISOString().split('T')[0],
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.lmpDate).toBe('LMP date cannot be more than 1 year in the past');
  });

  it('should require cycle length', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.cycleLength).toBeDefined();
  });

  it('should validate cycle length range', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '15',
      periodDuration: '5',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.cycleLength).toBe('Cycle length must be between 21 and 35 days');
  });

  it('should validate period duration range', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '28',
      periodDuration: '15',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.periodDuration).toBe('Period duration must be between 1 and 10 days');
  });

  it('should validate ovulation day range', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '5',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.ovulationDay).toBe('Ovulation day must be between 10 and 20');
  });

  it('should ensure ovulation day is less than cycle length', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '21',
      periodDuration: '5',
      ovulationDay: '22',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(false);
    expect(result.errors.ovulationDay).toBeDefined();
  });

  it('should allow optional period duration', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '28',
      periodDuration: '',
      ovulationDay: '14',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(true);
  });

  it('should allow optional ovulation day', () => {
    const formData: CycleFormData = {
      lmpDate: '2025-01-01',
      cycleLength: '28',
      periodDuration: '5',
      ovulationDay: '',
    };

    const result = validateCycleData(formData);
    expect(result.isValid).toBe(true);
  });
});
