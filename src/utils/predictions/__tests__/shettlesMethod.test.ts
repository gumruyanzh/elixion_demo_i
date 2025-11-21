import { describe, it, expect } from 'vitest';
import { ShettlesMethodPredictor } from '../shettlesMethod';
import { PredictionInput } from '../types';
import { ParentDemographic } from '../../../types/demographic';
import { CalculatedCycle } from '../../../types/cycle';

describe('ShettlesMethodPredictor', () => {
  const predictor = new ShettlesMethodPredictor();

  const mockMotherData: ParentDemographic = {
    birthDate: '1990-01-15',
    height: 165,
    weight: 60,
    bloodType: 'A+',
    hasChronicConditions: false,
    chronicConditions: [],
    medications: [],
    calculatedAge: 34,
  };

  // Helper function to create cycle data
  const createCycleData = (ovulationDate: Date): CalculatedCycle => {
    const lmp = new Date(ovulationDate);
    lmp.setDate(lmp.getDate() - 14); // Typical 14 days before ovulation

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
        conceptionMonth: 6,
        conceptionDate: new Date('2024-06-15'),
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('requires both cycle data');
    });

    it('should return unknown when conception date is missing', () => {
      const ovulationDate = new Date('2024-06-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('unknown');
      expect(result.explanation).toContain('requires both cycle data');
    });
  });

  describe('Male Predictions - Conception on or after ovulation', () => {
    it('should predict male when conception occurs on ovulation day', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeGreaterThan(0.5);
      expect(result.explanation).toContain('on the day of ovulation');
      expect(result.explanation).toContain('Y-chromosome sperm');
    });

    it('should predict male with high confidence when conception is 1 day after ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-16');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeGreaterThan(0.5);
      expect(result.explanation).toContain('1 day after ovulation');
    });

    it('should predict male when conception is 1 day before ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-14');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeDefined();
    });

    it('should predict male with lower confidence when timing is not optimal', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-18'); // 3 days after
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeLessThan(0.65);
    });
  });

  describe('Female Predictions - Conception before ovulation', () => {
    it('should predict female when conception is 2 days before ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-13');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeGreaterThan(0.6);
      expect(result.explanation).toContain('2 days before ovulation');
      expect(result.explanation).toContain('X-chromosome sperm');
    });

    it('should predict female with high confidence when conception is 3 days before ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-12');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeGreaterThan(0.6);
      expect(result.explanation).toContain('3 days before ovulation');
    });

    it('should predict female when conception is 4 days before ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-11');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeDefined();
    });

    it('should predict female with lower confidence when timing is not optimal', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-08'); // 7 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.method).toBe('Shettles Method');
      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeLessThan(0.70);
    });
  });

  describe('Confidence Levels', () => {
    it('should have highest confidence for optimal male timing (ovulation day)', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.confidence).toBeGreaterThanOrEqual(0.65);
      expect(result.confidence).toBeLessThanOrEqual(0.75);
    });

    it('should have highest confidence for optimal female timing (2-3 days before)', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-13'); // 2 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.confidence).toBeGreaterThanOrEqual(0.70);
      expect(result.confidence).toBeLessThanOrEqual(0.80);
    });
  });

  describe('Explanation Content', () => {
    it('should include timing description in explanation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-13');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('Shettles Method');
      expect(result.explanation).toContain('Confidence');
      expect(result.explanation).toContain('Note:');
    });

    it('should include scientific rationale in explanation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation).toContain('sperm');
      expect(result.explanation).toBeTruthy();
    });

    it('should include disclaimer about natural ratios', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-15');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.explanation?.toLowerCase()).toMatch(/natural|conception/);
    });
  });

  describe('Edge Cases', () => {
    it('should handle same date for ovulation and conception (time at midnight)', () => {
      const ovulationDate = new Date('2024-06-15T00:00:00');
      const conceptionDate = new Date('2024-06-15T00:00:00');
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeDefined();
    });

    it('should handle conception many days after ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-25'); // 10 days after
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('male');
      expect(result.confidence).toBeLessThan(0.70);
    });

    it('should handle conception many days before ovulation', () => {
      const ovulationDate = new Date('2024-06-15');
      const conceptionDate = new Date('2024-06-05'); // 10 days before
      const cycleData = createCycleData(ovulationDate);

      const input: PredictionInput = {
        motherData: mockMotherData,
        conceptionMonth: 6,
        cycleData,
        conceptionDate,
      };

      const result = predictor.predict(input);

      expect(result.prediction).toBe('female');
      expect(result.confidence).toBeDefined();
    });
  });
});
