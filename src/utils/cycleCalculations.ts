import { CycleData, CalculatedCycle } from '../types/cycle';

/**
 * Calculates cycle information based on input data
 */
export function calculateCycleInfo(data: CycleData): CalculatedCycle {
  const lmp = new Date(data.lmp);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  lmp.setHours(0, 0, 0, 0);

  // Calculate next period date
  const nextPeriodDate = new Date(lmp);
  nextPeriodDate.setDate(nextPeriodDate.getDate() + data.cycleLength);

  // Calculate ovulation date (typically 14 days before next period)
  const ovulationDay = data.ovulationDay || 14;
  const ovulationDate = new Date(lmp);
  ovulationDate.setDate(ovulationDate.getDate() + (data.cycleLength - ovulationDay));

  // Calculate fertile window (5 days before ovulation to 1 day after)
  const fertileWindowStart = new Date(ovulationDate);
  fertileWindowStart.setDate(fertileWindowStart.getDate() - 5);

  const fertileWindowEnd = new Date(ovulationDate);
  fertileWindowEnd.setDate(fertileWindowEnd.getDate() + 1);

  // Calculate current cycle day
  const timeDiff = today.getTime() - lmp.getTime();
  const currentCycleDay = Math.floor(timeDiff / (1000 * 60 * 60 * 24)) + 1;

  // Calculate days until next period
  const daysUntilNextPeriod = Math.ceil(
    (nextPeriodDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  return {
    lmp,
    cycleLength: data.cycleLength,
    nextPeriodDate,
    ovulationDate,
    fertileWindowStart,
    fertileWindowEnd,
    currentCycleDay: currentCycleDay > 0 ? currentCycleDay : 1,
    daysUntilNextPeriod,
  };
}

/**
 * Formats a date to YYYY-MM-DD format
 */
export function formatDateForInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a date to a readable string
 */
export function formatDateReadable(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
