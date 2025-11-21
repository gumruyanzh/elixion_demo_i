import { GenderPrediction, PredictionInput, PredictionMethod } from './types';

/**
 * Shettles Method Predictor
 *
 * The Shettles Method is a scientifically-based approach developed by Dr. Landrum Shettles
 * in the 1960s. It suggests that the timing of intercourse relative to ovulation can
 * influence the baby's sex.
 *
 * Theory:
 * - Y-chromosome sperm (male) are faster but less resilient
 * - X-chromosome sperm (female) are slower but more resilient
 *
 * Recommendations:
 * - For a boy: Intercourse on the day of ovulation or within 12 hours after
 *   (Y sperm's speed advantage helps them reach the egg first)
 * - For a girl: Intercourse 2-3 days before ovulation, then abstinence until after
 *   (X sperm's resilience allows them to survive longer and outlast Y sperm)
 *
 * Scientific Evidence:
 * Studies have shown mixed results, with some indicating up to 75% success rates
 * when timing is precisely followed, while others show no significant effect.
 * The method requires accurate ovulation tracking (basal body temperature, ovulation
 * predictor kits, or ultrasound monitoring).
 *
 * Limitations:
 * - Requires precise ovulation timing knowledge
 * - Success rates vary widely in studies (50-75%)
 * - Not a guarantee, as natural sex ratios are approximately 51% male, 49% female
 */
export class ShettlesMethodPredictor implements PredictionMethod {
  name = 'Shettles Method';

  /**
   * Calculate the number of days between conception and ovulation
   * Negative values mean conception occurred before ovulation
   * Positive values mean conception occurred after ovulation
   */
  private calculateDaysFromOvulation(conceptionDate: Date, ovulationDate: Date): number {
    const timeDiff = conceptionDate.getTime() - ovulationDate.getTime();
    return Math.round(timeDiff / (1000 * 60 * 60 * 24));
  }

  /**
   * Determine confidence level based on timing accuracy
   * The closer to the ideal timing, the higher the confidence
   */
  private calculateConfidence(daysFromOvulation: number, prediction: 'male' | 'female'): number {
    if (prediction === 'male') {
      // For male prediction: conception on ovulation day or within 1 day after
      if (daysFromOvulation >= 0 && daysFromOvulation <= 1) {
        return 0.70; // 70% confidence based on study estimates
      } else if (daysFromOvulation === -1 || daysFromOvulation === 2) {
        return 0.60; // 60% confidence for close timing
      } else {
        return 0.52; // Slightly above natural ratio
      }
    } else {
      // For female prediction: conception 2-3 days before ovulation
      if (daysFromOvulation >= -3 && daysFromOvulation <= -2) {
        return 0.75; // 75% confidence based on study estimates
      } else if (daysFromOvulation === -1 || daysFromOvulation === -4) {
        return 0.65; // 65% confidence for close timing
      } else {
        return 0.51; // Slightly above natural ratio
      }
    }
  }

  /**
   * Generate detailed explanation based on timing
   */
  private generateExplanation(
    daysFromOvulation: number,
    prediction: 'male' | 'female',
    confidence: number
  ): string {
    const timingDescription =
      daysFromOvulation === 0
        ? 'on the day of ovulation'
        : daysFromOvulation > 0
        ? `${daysFromOvulation} day${daysFromOvulation > 1 ? 's' : ''} after ovulation`
        : `${Math.abs(daysFromOvulation)} day${Math.abs(daysFromOvulation) > 1 ? 's' : ''} before ovulation`;

    let explanation = `Based on the Shettles Method, conception ${timingDescription} suggests a ${prediction} baby. `;

    if (prediction === 'male') {
      if (daysFromOvulation >= 0 && daysFromOvulation <= 1) {
        explanation += `This timing aligns well with the Shettles Method recommendation for males (intercourse on ovulation day), as Y-chromosome sperm are faster and more likely to reach the egg first. `;
      } else {
        explanation += `According to the Shettles Method, conception on or just after ovulation day favors male outcomes due to Y-chromosome sperm's speed advantage. `;
      }
    } else {
      if (daysFromOvulation >= -3 && daysFromOvulation <= -2) {
        explanation += `This timing aligns well with the Shettles Method recommendation for females (intercourse 2-3 days before ovulation), as X-chromosome sperm are more resilient and can survive longer to fertilize the egg. `;
      } else {
        explanation += `According to the Shettles Method, conception 2-3 days before ovulation favors female outcomes due to X-chromosome sperm's greater resilience. `;
      }
    }

    explanation += `Confidence: ${(confidence * 100).toFixed(0)}%. `;
    explanation += `Note: This method requires precise ovulation tracking and results vary. Natural conception has approximately 51% male, 49% female distribution.`;

    return explanation;
  }

  /**
   * Predict baby gender using the Shettles Method
   */
  predict(input: PredictionInput): GenderPrediction {
    const { cycleData, conceptionDate } = input;

    // Validate required data
    if (!cycleData || !conceptionDate) {
      return {
        method: this.name,
        prediction: 'unknown',
        explanation:
          'The Shettles Method requires both cycle data (including ovulation date) and conception date. Please provide menstrual cycle information for this prediction.',
      };
    }

    // Calculate days from ovulation
    const daysFromOvulation = this.calculateDaysFromOvulation(
      conceptionDate,
      cycleData.ovulationDate
    );

    // Determine prediction based on timing
    let prediction: 'male' | 'female';
    if (daysFromOvulation >= -1) {
      // Conception on or after ovulation (including 1 day before)
      prediction = 'male';
    } else {
      // Conception more than 1 day before ovulation
      prediction = 'female';
    }

    // Calculate confidence
    const confidence = this.calculateConfidence(daysFromOvulation, prediction);

    // Generate explanation
    const explanation = this.generateExplanation(daysFromOvulation, prediction, confidence);

    return {
      method: this.name,
      prediction,
      confidence,
      explanation,
    };
  }
}

export const shettlesMethodPredictor = new ShettlesMethodPredictor();
