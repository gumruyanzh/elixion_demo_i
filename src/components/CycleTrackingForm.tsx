import { useState } from 'react';
import { CycleFormData, ValidationResult } from '../types/cycle';
import { validateCycleData } from '../utils/validation';

interface CycleTrackingFormProps {
  onSubmit: (formData: CycleFormData) => void;
  initialData?: Partial<CycleFormData>;
}

export function CycleTrackingForm({ onSubmit, initialData }: CycleTrackingFormProps) {
  const [formData, setFormData] = useState<CycleFormData>({
    lmpDate: initialData?.lmpDate || '',
    cycleLength: initialData?.cycleLength || '28',
    periodDuration: initialData?.periodDuration || '5',
    ovulationDay: initialData?.ovulationDay || '14',
  });

  const [validation, setValidation] = useState<ValidationResult>({
    isValid: true,
    errors: {},
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (validation.errors[name as keyof typeof validation.errors]) {
      setValidation((prev) => ({
        ...prev,
        errors: {
          ...prev.errors,
          [name]: undefined,
        },
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationResult = validateCycleData(formData);
    setValidation(validationResult);

    if (validationResult.isValid) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="cycle-form">
      <div className="form-group">
        <label htmlFor="lmpDate">
          Last Menstrual Period (LMP) <span className="required">*</span>
        </label>
        <input
          type="date"
          id="lmpDate"
          name="lmpDate"
          value={formData.lmpDate}
          onChange={handleChange}
          className={validation.errors.lmpDate ? 'error' : ''}
        />
        {validation.errors.lmpDate && (
          <span className="error-message">{validation.errors.lmpDate}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="cycleLength">
          Average Cycle Length (days) <span className="required">*</span>
        </label>
        <input
          type="number"
          id="cycleLength"
          name="cycleLength"
          value={formData.cycleLength}
          onChange={handleChange}
          min="21"
          max="35"
          className={validation.errors.cycleLength ? 'error' : ''}
        />
        {validation.errors.cycleLength && (
          <span className="error-message">{validation.errors.cycleLength}</span>
        )}
        <span className="help-text">Typical range: 21-35 days</span>
      </div>

      <div className="form-group">
        <label htmlFor="periodDuration">Period Duration (days)</label>
        <input
          type="number"
          id="periodDuration"
          name="periodDuration"
          value={formData.periodDuration}
          onChange={handleChange}
          min="1"
          max="10"
          className={validation.errors.periodDuration ? 'error' : ''}
        />
        {validation.errors.periodDuration && (
          <span className="error-message">{validation.errors.periodDuration}</span>
        )}
        <span className="help-text">Typical range: 3-7 days</span>
      </div>

      <div className="form-group">
        <label htmlFor="ovulationDay">Ovulation Day (days before next period)</label>
        <input
          type="number"
          id="ovulationDay"
          name="ovulationDay"
          value={formData.ovulationDay}
          onChange={handleChange}
          min="10"
          max="20"
          className={validation.errors.ovulationDay ? 'error' : ''}
        />
        {validation.errors.ovulationDay && (
          <span className="error-message">{validation.errors.ovulationDay}</span>
        )}
        <span className="help-text">Typical: 14 days before next period</span>
      </div>

      <button type="submit" className="submit-button">
        Calculate Cycle
      </button>
    </form>
  );
}
