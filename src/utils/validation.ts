import { CycleFormData, ValidationResult } from '../types/cycle';

/**
 * Validates cycle form data
 */
export function validateCycleData(formData: CycleFormData): ValidationResult {
  const errors: ValidationResult['errors'] = {};
  let isValid = true;

  // Validate LMP date
  if (!formData.lmpDate) {
    errors.lmpDate = 'Last Menstrual Period date is required';
    isValid = false;
  } else {
    const lmpDate = new Date(formData.lmpDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isNaN(lmpDate.getTime())) {
      errors.lmpDate = 'Invalid date format';
      isValid = false;
    } else if (lmpDate > today) {
      errors.lmpDate = 'LMP date cannot be in the future';
      isValid = false;
    } else {
      // Check if LMP is not too far in the past (e.g., more than 1 year)
      const oneYearAgo = new Date(today);
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
      if (lmpDate < oneYearAgo) {
        errors.lmpDate = 'LMP date cannot be more than 1 year in the past';
        isValid = false;
      }
    }
  }

  // Validate cycle length
  if (!formData.cycleLength) {
    errors.cycleLength = 'Cycle length is required';
    isValid = false;
  } else {
    const cycleLength = parseInt(formData.cycleLength, 10);
    if (isNaN(cycleLength) || cycleLength < 21 || cycleLength > 35) {
      errors.cycleLength = 'Cycle length must be between 21 and 35 days';
      isValid = false;
    }
  }

  // Validate period duration (optional)
  if (formData.periodDuration) {
    const periodDuration = parseInt(formData.periodDuration, 10);
    if (isNaN(periodDuration) || periodDuration < 1 || periodDuration > 10) {
      errors.periodDuration = 'Period duration must be between 1 and 10 days';
      isValid = false;
    }
  }

  // Validate ovulation day (optional)
  if (formData.ovulationDay) {
    const ovulationDay = parseInt(formData.ovulationDay, 10);
    const cycleLength = parseInt(formData.cycleLength, 10);

    if (isNaN(ovulationDay) || ovulationDay < 10 || ovulationDay > 20) {
      errors.ovulationDay = 'Ovulation day must be between 10 and 20';
      isValid = false;
    } else if (!isNaN(cycleLength) && ovulationDay >= cycleLength) {
      errors.ovulationDay = 'Ovulation day must be less than cycle length';
      isValid = false;
    }
  }

  return { isValid, errors };
}
