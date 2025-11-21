import { describe, it, expect } from 'vitest';
import { TimingAnalysisPredictor } from '../timingAnalysis';
import { PredictionInput } from '../types';
import { ParentDemographic } from '../../../types/demographic';
import { CalculatedCycle } from '../../../types/cycle';

describe('TimingAnalysisPredictor', () => {
  const predictor = new TimingAnalysisPredictor();

  const mockMotherData: ParentDemographic = {
    birthDate: '1990-03-20',
    height: 168,
    weight: 62,
    bloodType: 'B+',
    hasChronicConditions: false,
    chronicConditions: [],
    medications: [],
    calculatedAge: 34,
  };

  // Helper function to create cycle data
  const createCycleData = (ovulationDate: Date): CalculatedCycle => {
    const lmp = new Date(ovulationDate);
    lmp.setDate(lmp.getDate() - 14);

    return {
      lmp,
      cycleLength: 28,
      nextPeriodDate: new Date(lmp.getTime() + 28 * 24 * 60 * 60 * 1000),
      ovulationDate,
      fertileWindowStart: new Date(ovulationDate.getTime() - 5 * 24 * 60 * 60 * 1000),
      fertileWindowEnd: new Date(ovulationDate.getTime() + 1 * 24 * 60 * 60 * 1000),
      currentCycleDay: 14,
      daysUntilNextPeriod: 14,
    };
  };

  describe('Missing Required Data', () => {
    it('should return unknown when cycle data is missing', () => {
      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        conceptionDate: new Date('2024-07-10'),
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('requires both cycle data');
    });

    it('should return unknown when conception date is missing', () => {
      const ovulationDate = new Date('2024-07-10');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('requires both cycle data');
    });
  });

  describe('Male Predictions - Timing at or after ovulation', () => {
    it('should predict male with highest confidence on ovulation day', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeGreaterThan(0.6);
      expect(result.explanation).toContain('on the day of ovulation');
      expect(result.explanation).toContain('Ovulation day');
    });

    it('should predict male when conception is 1 day after ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-16');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeGreaterThan(0.5);
      expect(result.explanation).toContain('1 day after ovulation');
    });

    it('should predict male when conception is 1 day before ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-14');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeDefined();
      expect(result.explanation).toContain('1 day before ovulation');
    });
  });

  describe('Female Predictions - Early fertile window timing', () => {
    it('should predict female when conception is 2 days before ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-13');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeGreaterThan(0.5);
      expect(result.explanation).toContain('2 days before ovulation');
    });

    it('should predict female when conception is 3 days before ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-12');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeGreaterThan(0.6);
      expect(result.explanation).toContain('3 days before ovulation');
    });

    it('should predict female with high confidence when conception is 5 days before ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-10');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Timing Analysis');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeGreaterThan(0.65);
      expect(result.explanation).toContain('5 days before ovulation');
    });
  });

  describe('Cycle Phase Analysis', () => {
    it('should identify ovulation day correctly', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('Ovulation day');
    });

    it('should identify early fertile window phase', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-11'); // 4 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('Early fertile window');
    });

    it('should identify late fertile window phase', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-14'); // 1 day before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('fertile window');
    });

    it('should warn when timing is outside fertile window', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-08'); // 7 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('outside the typical fertile window');
    });
  });

  describe('Probability Calculations', () => {
    it('should show male bias probability for ovulation day timing', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('male');
      expect(result.explanation).toMatch(/\d+%/); // Contains percentage
    });

    it('should show female bias probability for early fertile window timing', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-10'); // 5 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('female');
      expect(result.explanation).toMatch(/\d+%/);
    });

    it('should return unknown for timing well after fertile window', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-20'); // 5 days after
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
    });
  });

  describe('Explanation Content', () => {
    it('should include scientific context in explanation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('research');
      expect(result.explanation).toContain('Timing Analysis');
    });

    it('should mention sperm characteristics in explanation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation.toLowerCase()).toMatch(/sperm|chromosome/);
    });

    it('should include confidence level in explanation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-13');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('Confidence level');
      expect(result.confidence).toBeDefined();
    });

    it('should include disclaimer about statistical nature', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('statistical');
      expect(result.explanation.toLowerCase()).toMatch(/important|note/);
    });
  });

  describe('Edge Cases', () => {
    it('should handle exact same date and time', () => {
      const ovulationDate = new Date('2024-07-15T12:00:00');
      const conceptionDate = new Date('2024-07-15T12:00:00');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeDefined();
    });

    it('should handle conception many days before ovulation', () => {
      const ovulationDate = new Date('2024-07-15');
      const conceptionDate = new Date('2024-07-01'); // 14 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('outside');
    });

    it('should handle different months for ovulation and conception', () => {
      const ovulationDate = new Date('2024-06-30');
      const conceptionDate = new Date('2024-07-02'); // 2 days after, different month
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('unknown');
      expect(result.confidence).toBeDefined();
    });
  });

  describe('Confidence Ranges', () => {
    it('should have confidence between 0 and 1', () => {
      const ovulationDate = new Date('2024-07-15');
      const testDates = [
        new Date('2024-07-10'), // 5 days before
        new Date('2024-07-13'), // 2 days before
        new Date('2024-07-15'), // ovulation day
        new Date('2024-07-16'), // 1 day after
      ];

      testDates.forEach((conceptionDate) => {
        const cycleData = createCycleData(ovulationDate);
        const input: PredictionInput = {
          motherData: mockMotherData,
          conceptionMonth: 7,
          cycleData,
          conceptionDate,
        };

        const result = predictor.predict(input);

        expect(result.confidence).toBeGreaterThanOrEqual(0);
        expect(result.confidence).toBeLessThanOrEqual(1);
      });
    });

    it('should have higher confidence for optimal timings', () => {
      const ovulationDate = new Date('2024-07-15');

      // Test optimal male timing (ovulation day)
      const maleOptimalDate = new Date('2024-07-15');
      const cycleDataMale = createCycleData(ovulationDate);
      const inputMale: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData: cycleDataMale,
        conceptionDate: maleOptimalDate,
      };
      const resultMale = predictor.predict(inputMale);

      // Test optimal female timing (5 days before)
      const femaleOptimalDate = new Date('2024-07-10');
      const cycleDataFemale = createCycleData(ovulationDate);
      const inputFemale: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 7,
        cycleData: cycleDataFemale,
        conceptionDate: femaleOptimalDate,
      };
      const resultFemale = predictor.predict(inputFemale);

      expect(resultMale.confidence).toBeGreaterThan(0.6);
      expect(resultFemale.confidence).toBeGreaterThan(0.65);
    });
  });
});
