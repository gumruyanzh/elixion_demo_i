/**
 * Represents menstrual cycle data
 */
export interface CycleData {
  /** Last Menstrual Period - the first day of the last period */
  lmp: Date;
  /** Average cycle length in days (typically 21-35 days) */
  cycleLength: number;
  /** Average period duration in days */
  periodDuration?: number;
  /** Ovulation day (day of cycle when ovulation occurs, typically around day 14) */
  ovulationDay?: number;
}

/**
 * Represents calculated cycle information
 */
export interface CalculatedCycle {
  /** Last Menstrual Period */
  lmp: Date;
  /** Cycle length in days */
  cycleLength: number;
  /** Estimated next period date */
  nextPeriodDate: Date;
  /** Estimated ovulation date */
  ovulationDate: Date;
  /** Fertile window start date */
  fertileWindowStart: Date;
  /** Fertile window end date */
  fertileWindowEnd: Date;
  /** Current cycle day */
  currentCycleDay: number;
  /** Days until next period */
  daysUntilNextPeriod: number;
}

/**
 * Form data for cycle input
 */
export interface CycleFormData {
  lmpDate: string;
  cycleLength: string;
  periodDuration: string;
  ovulationDay: string;
}

/**
 * Validation result for cycle data
 */
export interface ValidationResult {
  isValid: boolean;
  errors: {
    lmpDate?: string;
    cycleLength?: string;
    periodDuration?: string;
    ovulationDay?: string;
  };
}
