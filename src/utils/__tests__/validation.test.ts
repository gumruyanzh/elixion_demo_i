import { describe, it, expect } from 'vitest';
import { calculateAge, validateDemographicForm } from '../validation';
import { ParentDemographic } from '../../types/demographic';

describe('calculateAge', () => {
  it('should calculate age correctly for a birth date', () => {
    const birthDate = '1990-01-01';
    const age = calculateAge(birthDate);
    expect(age).toBeGreaterThanOrEqual(33);
    expect(age).toBeLessThanOrEqual(35);
  });

  it('should handle leap year birth dates', () => {
    const birthDate = '2000-02-29';
    const age = calculateAge(birthDate);
    expect(age).toBeGreaterThanOrEqual(23);
    expect(age).toBeLessThanOrEqual(25);
  });

  it('should return 0 for current year birth', () => {
    const today = new Date();
    const birthDate = `${today.getFullYear()}-01-01`;
    const age = calculateAge(birthDate);
    expect(age).toBeLessThanOrEqual(1);
  });
});

describe('validateDemographicForm', () => {
  it('should return error when birth date is missing', () => {
    const data: Partial<ParentDemographic> = {};
    const errors = validateDemographicForm(data);
    expect(errors.birthDate).toBe('Birth date is required');
  });

  it('should return error when birth date is in the future', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 1);
    const data: Partial<ParentDemographic> = {
      birthDate: futureDate.toISOString().split('T')[0],
    };
    const errors = validateDemographicForm(data);
    expect(errors.birthDate).toBe('Birth date cannot be in the future');
  });

  it('should return error when parent is under 18', () => {
    const recentDate = new Date();
    recentDate.setFullYear(recentDate.getFullYear() - 10);
    const data: Partial<ParentDemographic> = {
      birthDate: recentDate.toISOString().split('T')[0],
    };
    const errors = validateDemographicForm(data);
    expect(errors.birthDate).toBe('Parent must be at least 18 years old');
  });

  it('should accept valid birth date for adult', () => {
    const validDate = new Date();
    validDate.setFullYear(validDate.getFullYear() - 30);
    const data: Partial<ParentDemographic> = {
      birthDate: validDate.toISOString().split('T')[0],
    };
    const errors = validateDemographicForm(data);
    expect(errors.birthDate).toBeUndefined();
  });

  it('should return error for invalid height', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      height: 400,
    };
    const errors = validateDemographicForm(data);
    expect(errors.height).toBe('Height must be between 50 and 300 cm');
  });

  it('should return error for invalid weight', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      weight: 600,
    };
    const errors = validateDemographicForm(data);
    expect(errors.weight).toBe('Weight must be between 20 and 500 kg');
  });

  it('should accept valid height and weight', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      height: 170,
      weight: 70,
    };
    const errors = validateDemographicForm(data);
    expect(errors.height).toBeUndefined();
    expect(errors.weight).toBeUndefined();
  });

  it('should require chronic conditions when checkbox is checked', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      hasChronicConditions: true,
      chronicConditions: [],
    };
    const errors = validateDemographicForm(data);
    expect(errors.chronicConditions).toBe('Please specify at least one chronic condition');
  });

  it('should require medications when checkbox is checked', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      takesRegularMedication: true,
      medications: [],
    };
    const errors = validateDemographicForm(data);
    expect(errors.medications).toBe('Please specify at least one medication');
  });

  it('should pass validation with complete valid data', () => {
    const data: Partial<ParentDemographic> = {
      birthDate: '1990-01-01',
      age: 34,
      bloodType: 'A+',
      height: 170,
      weight: 70,
      hasChronicConditions: false,
      chronicConditions: [],
      takesRegularMedication: false,
      medications: [],
      smokingStatus: 'never',
      exerciseFrequency: 'regular',
    };
    const errors = validateDemographicForm(data);
    expect(Object.keys(errors).length).toBe(0);
  });
});
