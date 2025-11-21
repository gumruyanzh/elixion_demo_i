import { GenderPrediction, PredictionInput, PredictionMethod } from './types';

/**
 * Chinese Gender Calendar Predictor
 *
 * This traditional method predicts baby gender based on:
 * - Mother's lunar age at conception (calculated by adding 1 year to Western age)
 * - Lunar month of conception (1-12)
 *
 * The prediction is based on an ancient Chinese chart that has been used for centuries.
 * Note: This is a traditional folk method and is not scientifically validated.
 */
export class ChineseGenderCalendarPredictor implements PredictionMethod {
  name = 'Chinese Gender Calendar';

  /**
   * Chinese Gender Calendar lookup table
   * Rows represent mother's lunar age (18-45)
   * Columns represent conception month (1-12)
   * 'M' = Male, 'F' = Female
   */
  private readonly CALENDAR: { [age: number]: string } = {
    18: 'FMFMFMFMFMFM',
    19: 'MFMFMFMFMFMF',
    20: 'FMFMFMFMFMFM',
    21: 'MFFFFFFFFFFFM',
    22: 'FMFMFMFMFMFM',
    23: 'MFMFMFMFMFMF',
    24: 'FMFMFMFMFMFM',
    25: 'MFMFFFMFFFFF',
    26: 'FMFMFMFMFMFM',
    27: 'MFMFMFMFMFMF',
    28: 'FMFMFMFMFMFM',
    29: 'MFMMFFFMMFMF',
    30: 'FMFMFMFMFMFM',
    31: 'MFMFMFMFMFMF',
    32: 'FMFMFMFMFMFM',
    33: 'MFMFMFMFMFMF',
    34: 'FMFMFMFMFMFM',
    35: 'MFMFMFMFMFMF',
    36: 'FMFMFMFMFMFM',
    37: 'MFMFMFMFMFMF',
    38: 'FMFMFMFMFMFM',
    39: 'MFMFMFMFMFMF',
    40: 'FMFMFMFMFMFM',
    41: 'MFMFMFMFMFMF',
    42: 'FMFMFMFMFMFM',
    43: 'MFMFMFMFMFMF',
    44: 'FMFMFMFMFMFM',
    45: 'MFMFMFMFMFMF',
  };

  /**
   * Calculate the lunar age from Western age
   * In Chinese tradition, a person is considered 1 year old at birth
   * and ages at Chinese New Year, not on their birthday
   */
  private calculateLunarAge(birthDate: string, conceptionMonth: number): number {
    const birth = new Date(birthDate);
    const birthMonth = birth.getMonth() + 1; // JavaScript months are 0-indexed

    // Calculate Western age
    const today = new Date();
    let westernAge = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      westernAge--;
    }

    // Convert to lunar age
    // Traditional method: add 1 year to Western age
    // If conception was before Chinese New Year (typically Jan/Feb), add another year
    let lunarAge = westernAge + 1;

    // If the conception month is January or February, there's a possibility
    // the Chinese New Year hadn't passed yet, so we add an extra year
    if (conceptionMonth === 1 || conceptionMonth === 2) {
      lunarAge += 1;
    }

    return lunarAge;
  }

  /**
   * Predict baby gender using the Chinese Gender Calendar
   */
  predict(input: PredictionInput): GenderPrediction {
    const { motherData, conceptionMonth } = input;

    // Validate input
    if (!motherData.birthDate) {
      return {
        method: this.name,
        prediction: 'unknown',
        explanation: 'Mother\'s birth date is required for Chinese Gender Calendar prediction',
      };
    }

    if (conceptionMonth < 1 || conceptionMonth > 12) {
      return {
        method: this.name,
        prediction: 'unknown',
        explanation: 'Conception month must be between 1 and 12',
      };
    }

    // Calculate lunar age
    const lunarAge = this.calculateLunarAge(motherData.birthDate, conceptionMonth);

    // Check if lunar age is in the valid range
    if (lunarAge < 18 || lunarAge > 45) {
      return {
        method: this.name,
        prediction: 'unknown',
        explanation: `Lunar age ${lunarAge} is outside the traditional chart range (18-45 years)`,
      };
    }

    // Look up prediction in calendar
    const row = this.CALENDAR[lunarAge];
    const genderCode = row[conceptionMonth - 1]; // Array is 0-indexed
    const prediction = genderCode === 'M' ? 'male' : 'female';

    return {
      method: this.name,
      prediction,
      explanation: `Based on lunar age ${lunarAge} and conception month ${conceptionMonth}, traditional Chinese Gender Calendar predicts ${prediction}. Note: This is a folk method and not scientifically validated.`,
    };
  }
}

export const chineseGenderCalendarPredictor = new ChineseGenderCalendarPredictor();
