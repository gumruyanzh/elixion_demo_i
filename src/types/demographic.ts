export interface ParentDemographic {
  birthDate: string;
  age: number;
  bloodType?: string;
  height?: number; // in cm
  weight?: number; // in kg
  hasChronicConditions: boolean;
  chronicConditions?: string[];
  takesRegularMedication: boolean;
  medications?: string[];
  smokingStatus: 'never' | 'former' | 'current';
  exerciseFrequency: 'none' | 'occasional' | 'regular' | 'frequent';
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface FormErrors {
  [key: string]: string;
}
