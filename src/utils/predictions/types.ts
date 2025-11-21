import { ParentDemographic } from '../../types/demographic';
import { CalculatedCycle } from '../../types/cycle';

export interface GenderPrediction {
  method: string;
  prediction: 'male' | 'female' | 'unknown';
  confidence?: number;
  explanation?: string;
}

export interface PredictionInput {
  motherData: ParentDemographic;
  conceptionMonth: number; // 1-12
  cycleData?: CalculatedCycle;
  conceptionDate?: Date;
}

export interface PredictionMethod {
  name: string;
  predict(input: PredictionInput): GenderPrediction;
}
