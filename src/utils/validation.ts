import { ParentDemographic, FormErrors } from '../types/demographic';

export const calculateAge = (birthDate: string): number => {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
};

export const validateDemographicForm = (data: Partial<ParentDemographic>): FormErrors => {
  const errors: FormErrors = {};

  // Validate birth date
  if (!data.birthDate) {
    errors.birthDate = 'Birth date is required';
  } else {
    const birthDate = new Date(data.birthDate);
    const today = new Date();
    const minDate = new Date();
    minDate.setFullYear(today.getFullYear() - 100);

    if (birthDate > today) {
      errors.birthDate = 'Birth date cannot be in the future';
    } else if (birthDate < minDate) {
      errors.birthDate = 'Please enter a valid birth date';
    } else {
      // Check if parent is at least 18 years old
      const age = calculateAge(data.birthDate);
      if (age < 18) {
        errors.birthDate = 'Parent must be at least 18 years old';
      }
    }
  }

  // Validate height if provided
  if (data.height !== undefined && data.height !== null) {
    if (data.height < 50 || data.height > 300) {
      errors.height = 'Height must be between 50 and 300 cm';
    }
  }

  // Validate weight if provided
  if (data.weight !== undefined && data.weight !== null) {
    if (data.weight < 20 || data.weight > 500) {
      errors.weight = 'Weight must be between 20 and 500 kg';
    }
  }

  // Validate chronic conditions if checkbox is checked
  if (data.hasChronicConditions && (!data.chronicConditions || data.chronicConditions.length === 0)) {
    errors.chronicConditions = 'Please specify at least one chronic condition';
  }

  // Validate medications if checkbox is checked
  if (data.takesRegularMedication && (!data.medications || data.medications.length === 0)) {
    errors.medications = 'Please specify at least one medication';
  }

  return errors;
};
