import React, { useState, useEffect } from 'react';
import { ParentDemographic, FormErrors } from '../types/demographic';
import { calculateAge, validateDemographicForm } from '../utils/validation';
import './ParentDemographicForm.css';

const ParentDemographicForm: React.FC = () => {
  const [formData, setFormData] = useState<Partial<ParentDemographic>>({
    birthDate: '',
    age: 0,
    bloodType: '',
    height: undefined,
    weight: undefined,
    hasChronicConditions: false,
    chronicConditions: [],
    takesRegularMedication: false,
    medications: [],
    smokingStatus: 'never',
    exerciseFrequency: 'occasional',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [chronicConditionInput, setChronicConditionInput] = useState('');
  const [medicationInput, setMedicationInput] = useState('');

  // Auto-calculate age when birth date changes
  useEffect(() => {
    if (formData.birthDate) {
      const age = calculateAge(formData.birthDate);
      setFormData((prev) => ({ ...prev, age }));
    }
  }, [formData.birthDate]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData((prev) => ({
        ...prev,
        [name]: value === '' ? undefined : parseFloat(value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleAddChronicCondition = () => {
    if (chronicConditionInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        chronicConditions: [...(prev.chronicConditions || []), chronicConditionInput.trim()],
      }));
      setChronicConditionInput('');
      if (errors.chronicConditions) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.chronicConditions;
          return newErrors;
        });
      }
    }
  };

  const handleRemoveChronicCondition = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      chronicConditions: prev.chronicConditions?.filter((_, i) => i !== index),
    }));
  };

  const handleAddMedication = () => {
    if (medicationInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        medications: [...(prev.medications || []), medicationInput.trim()],
      }));
      setMedicationInput('');
      if (errors.medications) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.medications;
          return newErrors;
        });
      }
    }
  };

  const handleRemoveMedication = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      medications: prev.medications?.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(false);

    const validationErrors = validateDemographicForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Form is valid - in a real app, this would send data to backend
    console.log('Form submitted successfully:', formData);
    setSubmitted(true);
    setErrors({});
  };

  const handleReset = () => {
    setFormData({
      birthDate: '',
      age: 0,
      bloodType: '',
      height: undefined,
      weight: undefined,
      hasChronicConditions: false,
      chronicConditions: [],
      takesRegularMedication: false,
      medications: [],
      smokingStatus: 'never',
      exerciseFrequency: 'occasional',
    });
    setErrors({});
    setSubmitted(false);
    setChronicConditionInput('');
    setMedicationInput('');
  };

  return (
    <div className="form-container">
      <h1>Parent Demographic Information</h1>
      <p className="form-description">
        Please provide your demographic and health information for gender prediction calculations.
      </p>

      {submitted && (
        <div className="success-message">
          Form submitted successfully! Age calculated: {formData.age} years old.
        </div>
      )}

      <form onSubmit={handleSubmit} className="demographic-form">
        {/* Basic Information Section */}
        <section className="form-section">
          <h2>Basic Information</h2>

          <div className="form-group">
            <label htmlFor="birthDate">
              Birth Date <span className="required">*</span>
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleInputChange}
              className={errors.birthDate ? 'error' : ''}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.birthDate && <span className="error-message">{errors.birthDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="age">Age (auto-calculated)</label>
            <input
              type="number"
              id="age"
              name="age"
              value={formData.age || ''}
              readOnly
              className="readonly-field"
            />
          </div>

          <div className="form-group">
            <label htmlFor="bloodType">Blood Type</label>
            <select
              id="bloodType"
              name="bloodType"
              value={formData.bloodType}
              onChange={handleInputChange}
            >
              <option value="">Select blood type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="height">Height (cm)</label>
              <input
                type="number"
                id="height"
                name="height"
                value={formData.height || ''}
                onChange={handleInputChange}
                placeholder="e.g., 170"
                min="50"
                max="300"
                className={errors.height ? 'error' : ''}
              />
              {errors.height && <span className="error-message">{errors.height}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="weight">Weight (kg)</label>
              <input
                type="number"
                id="weight"
                name="weight"
                value={formData.weight || ''}
                onChange={handleInputChange}
                placeholder="e.g., 70"
                min="20"
                max="500"
                className={errors.weight ? 'error' : ''}
              />
              {errors.weight && <span className="error-message">{errors.weight}</span>}
            </div>
          </div>
        </section>

        {/* Health Information Section */}
        <section className="form-section">
          <h2>Health Information</h2>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="hasChronicConditions"
                checked={formData.hasChronicConditions}
                onChange={handleInputChange}
              />
              I have chronic health conditions
            </label>
          </div>

          {formData.hasChronicConditions && (
            <div className="form-group">
              <label htmlFor="chronicConditionInput">Chronic Conditions</label>
              <div className="input-with-button">
                <input
                  type="text"
                  id="chronicConditionInput"
                  value={chronicConditionInput}
                  onChange={(e) => setChronicConditionInput(e.target.value)}
                  placeholder="e.g., Diabetes, Hypertension"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddChronicCondition())}
                />
                <button
                  type="button"
                  onClick={handleAddChronicCondition}
                  className="add-button"
                >
                  Add
                </button>
              </div>
              {errors.chronicConditions && (
                <span className="error-message">{errors.chronicConditions}</span>
              )}
              {formData.chronicConditions && formData.chronicConditions.length > 0 && (
                <ul className="item-list">
                  {formData.chronicConditions.map((condition, index) => (
                    <li key={index}>
                      {condition}
                      <button
                        type="button"
                        onClick={() => handleRemoveChronicCondition(index)}
                        className="remove-button"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="takesRegularMedication"
                checked={formData.takesRegularMedication}
                onChange={handleInputChange}
              />
              I take regular medication
            </label>
          </div>

          {formData.takesRegularMedication && (
            <div className="form-group">
              <label htmlFor="medicationInput">Medications</label>
              <div className="input-with-button">
                <input
                  type="text"
                  id="medicationInput"
                  value={medicationInput}
                  onChange={(e) => setMedicationInput(e.target.value)}
                  placeholder="e.g., Metformin, Lisinopril"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMedication())}
                />
                <button type="button" onClick={handleAddMedication} className="add-button">
                  Add
                </button>
              </div>
              {errors.medications && <span className="error-message">{errors.medications}</span>}
              {formData.medications && formData.medications.length > 0 && (
                <ul className="item-list">
                  {formData.medications.map((medication, index) => (
                    <li key={index}>
                      {medication}
                      <button
                        type="button"
                        onClick={() => handleRemoveMedication(index)}
                        className="remove-button"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="smokingStatus">Smoking Status</label>
            <select
              id="smokingStatus"
              name="smokingStatus"
              value={formData.smokingStatus}
              onChange={handleInputChange}
            >
              <option value="never">Never smoked</option>
              <option value="former">Former smoker</option>
              <option value="current">Current smoker</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="exerciseFrequency">Exercise Frequency</label>
            <select
              id="exerciseFrequency"
              name="exerciseFrequency"
              value={formData.exerciseFrequency}
              onChange={handleInputChange}
            >
              <option value="none">None</option>
              <option value="occasional">Occasional (1-2 times/week)</option>
              <option value="regular">Regular (3-4 times/week)</option>
              <option value="frequent">Frequent (5+ times/week)</option>
            </select>
          </div>
        </section>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit" className="submit-button">
            Submit
          </button>
          <button type="button" onClick={handleReset} className="reset-button">
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
};

export default ParentDemographicForm;
