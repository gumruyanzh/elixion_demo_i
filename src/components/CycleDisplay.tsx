import { CalculatedCycle } from '../types/cycle';
import { formatDateReadable } from '../utils/cycleCalculations';

interface CycleDisplayProps {
  cycleInfo: CalculatedCycle;
  onClear: () => void;
}

export function CycleDisplay({ cycleInfo, onClear }: CycleDisplayProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isInFertileWindow = (date: Date): boolean => {
    return date >= cycleInfo.fertileWindowStart && date <= cycleInfo.fertileWindowEnd;
  };

  const isPeriodWeek = (): boolean => {
    return cycleInfo.currentCycleDay <= (cycleInfo.cycleLength / 7);
  };

  return (
    <div className="cycle-display">
      <h2>Your Cycle Information</h2>

      <div className="cycle-summary">
        <div className="summary-card">
          <h3>Current Status</h3>
          <p className="cycle-day">Day {cycleInfo.currentCycleDay} of {cycleInfo.cycleLength}</p>
          {isPeriodWeek() && <span className="badge period-badge">Period Week</span>}
          {isInFertileWindow(today) && <span className="badge fertile-badge">Fertile Window</span>}
        </div>

        <div className="summary-card">
          <h3>Next Period</h3>
          <p className="date">{formatDateReadable(cycleInfo.nextPeriodDate)}</p>
          <p className="days-until">
            {cycleInfo.daysUntilNextPeriod > 0
              ? `in ${cycleInfo.daysUntilNextPeriod} days`
              : cycleInfo.daysUntilNextPeriod === 0
              ? 'Today'
              : `${Math.abs(cycleInfo.daysUntilNextPeriod)} days overdue`}
          </p>
        </div>
      </div>

      <div className="cycle-details">
        <h3>Cycle Details</h3>

        <div className="detail-row">
          <span className="label">Last Period Started:</span>
          <span className="value">{formatDateReadable(cycleInfo.lmp)}</span>
        </div>

        <div className="detail-row">
          <span className="label">Estimated Ovulation:</span>
          <span className="value">{formatDateReadable(cycleInfo.ovulationDate)}</span>
        </div>

        <div className="detail-row">
          <span className="label">Fertile Window:</span>
          <span className="value">
            {formatDateReadable(cycleInfo.fertileWindowStart)} -{' '}
            {formatDateReadable(cycleInfo.fertileWindowEnd)}
          </span>
        </div>

        <div className="detail-row">
          <span className="label">Cycle Length:</span>
          <span className="value">{cycleInfo.cycleLength} days</span>
        </div>
      </div>

      <div className="disclaimer">
        <p>
          <strong>Note:</strong> This information is for educational purposes only and should not
          be used as a sole method of contraception or medical diagnosis. Please consult with a
          healthcare provider for personalized advice.
        </p>
      </div>

      <button onClick={onClear} className="clear-button">
        Clear Data
      </button>
    </div>
  );
}
