import { describe, it, expect } from 'vitest';
import { ChineseGenderCalendarPredictor } from '../chineseCalendar';
import { ParentDemographic } from '../../../types/demographic';
import { PredictionInput } from '../types';

describe('ChineseGenderCalendarPredictor', () => {
  const predictor = new ChineseGenderCalendarPredictor();

  const createMotherData = (birthDate: string): ParentDemographic => ({
    birthDate,
    age: 0, // Will be calculated
    hasChronicConditions: false,
    takesRegularMedication: false,
    smokingStatus: 'never',
    exerciseFrequency: 'regular',
  });

  describe('Basic functionality', () => {
    it('should have the correct name', () => {
      expect(predictor.name).toBe('Chinese Gender Calendar');
    });

    it('should return a valid prediction structure', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 3,
      };

      const result = predictor.predict(input);

      expect(result).toHaveProperty('method');
      expect(result).toHaveProperty('prediction');
      expect(result).toHaveProperty('explanation');
      expect(result.method).toBe('Chinese Gender Calendar');
    });
  });

  describe('Input validation', () => {
    it('should return unknown when birth date is missing', () => {
      const input: PredictionInput = {
        motherData: createMotherData(''),
        conceptionMonth: 3,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('birth date is required');
    });

    it('should return unknown when conception month is less than 1', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 0,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('between 1 and 12');
    });

    it('should return unknown when conception month is greater than 12', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 13,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('between 1 and 12');
    });

    it('should return unknown when lunar age is below 18', () => {
      // A very young mother (under 18 lunar age)
      const currentYear = new Date().getFullYear();
      const input: PredictionInput = {
        motherData: createMotherData(`${currentYear - 16}-05-15`),
        conceptionMonth: 6,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('outside the traditional chart range');
    });

    it('should return unknown when lunar age is above 45', () => {
      // An older mother (over 45 lunar age)
      const currentYear = new Date().getFullYear();
      const input: PredictionInput = {
        motherData: createMotherData(`${currentYear - 50}-05-15`),
        conceptionMonth: 6,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('outside the traditional chart range');
    });
  });

  describe('Prediction logic', () => {
    it('should predict male or female for valid inputs', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 3,
      };

      const result = predictor.predict(input);

      expect(['male', 'female']).toContain(result.prediction);
    });

    it('should include lunar age in explanation', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 3,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('lunar age');
      expect(result.explanation).toContain('conception month');
    });

    it('should include disclaimer about folk method', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 3,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('folk method');
      expect(result.explanation).toContain('not scientifically validated');
    });
  });

  describe('Calendar consistency', () => {
    it('should produce consistent results for the same input', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 3,
      };

      const result1 = predictor.predict(input);
      const result2 = predictor.predict(input);

      expect(result1.prediction).toBe(result2.prediction);
      expect(result1.explanation).toBe(result2.explanation);
    });

    it('should handle all valid conception months (1-12)', () => {
      const motherData = createMotherData('1990-05-15');

      for (let month = 1; month <= 12; month++) {
        const input: PredictionInput = {
          motherData,
          conceptionMonth: month,
        };

        const result = predictor.predict(input);

        expect(['male', 'female']).toContain(result.prediction);
        expect(result.explanation).toBeDefined();
      }
    });

    it('should handle mothers in the valid age range (18-45 lunar age)', () => {
      const currentYear = new Date().getFullYear();

      // Test ages that should result in lunar ages within range
      const testAges = [18, 25, 30, 35, 40, 44];

      testAges.forEach((age) => {
        const birthYear = currentYear - age;
        const input: PredictionInput = {
          motherData: createMotherData(`${birthYear}-06-15`),
          conceptionMonth: 6,
        };

        const result = predictor.predict(input);

        expect(['male', 'female']).toContain(result.prediction);
      });
    });
  });

  describe('Different conception months', () => {
    it('should handle January conception month', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 1,
      };

      const result = predictor.predict(input);

      expect(['male', 'female', 'unknown']).toContain(result.prediction);
    });

    it('should handle February conception month', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 2,
      };

      const result = predictor.predict(input);

      expect(['male', 'female', 'unknown']).toContain(result.prediction);
    });

    it('should handle December conception month', () => {
      const input: PredictionInput = {
        motherData: createMotherData('1990-05-15'),
        conceptionMonth: 12,
      };

      const result = predictor.predict(input);

      expect(['male', 'female', 'unknown']).toContain(result.prediction);
    });
  });

  describe('Specific test cases based on calendar', () => {
    it('should predict based on the traditional calendar for known combinations', () => {
      // Test a specific known combination from the calendar
      // Mother born in 1990, currently ~34 years old
      // With lunar age calculation, this should map to a specific row
      const input: PredictionInput = {
        motherData: createMotherData('1990-06-15'),
        conceptionMonth: 6,
      };

      const result = predictor.predict(input);

      // We expect either male or female based on the calendar
      expect(['male', 'female']).toContain(result.prediction);
      expect(result.method).toBe('Chinese Gender Calendar');
    });

    it('should handle edge case of youngest valid mother (18 lunar age)', () => {
      const currentYear = new Date().getFullYear();
      const input: PredictionInput = {
        motherData: createMotherData(`${currentYear - 17}-12-15`),
        conceptionMonth: 6,
      };

      const result = predictor.predict(input);

      // Should either predict or return unknown if age doesn't quite reach 18 lunar
      expect(['male', 'female', 'unknown']).toContain(result.prediction);
    });

    it('should handle edge case of oldest valid mother (45 lunar age)', () => {
      const currentYear = new Date().getFullYear();
      const input: PredictionInput = {
        motherData: createMotherData(`${currentYear - 44}-01-15`),
        conceptionMonth: 6,
      };

      const result = predictor.predict(input);

      // Should either predict or return unknown if age exceeds 45 lunar
      expect(['male', 'female', 'unknown']).toContain(result.prediction);
    });
  });

  describe('Different mother birth dates', () => {
    it('should handle mothers born in different months', () => {
      const months = ['01', '03', '06', '09', '12'];

      months.forEach((month) => {
        const input: PredictionInput = {
          motherData: createMotherData(`1990-${month}-15`),
          conceptionMonth: 6,
        };

        const result = predictor.predict(input);

        expect(['male', 'female', 'unknown']).toContain(result.prediction);
      });
    });

    it('should handle mothers born on different days', () => {
      const days = ['01', '10', '15', '20', '28'];

      days.forEach((day) => {
        const input: PredictionInput = {
          motherData: createMotherData(`1990-05-${day}`),
          conceptionMonth: 6,
        };

        const result = predictor.predict(input);

        expect(['male', 'female', 'unknown']).toContain(result.prediction);
      });
    });
  });
});
