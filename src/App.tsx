import { useState, useEffect } from 'react';
import { CycleTrackingForm } from './components/CycleTrackingForm';
import { CycleDisplay } from './components/CycleDisplay';
import { CycleFormData, CycleData, CalculatedCycle } from './types/cycle';
import { calculateCycleInfo, formatDateForInput } from './utils/cycleCalculations';
import { saveCycleData, loadCycleData, clearCycleData } from './utils/storage';
import './App.css';

function App() {
  const [cycleInfo, setCycleInfo] = useState<CalculatedCycle | null>(null);

  useEffect(() => {
    // Load saved data on mount
    const savedData = loadCycleData();
    if (savedData) {
      const calculated = calculateCycleInfo(savedData);
      setCycleInfo(calculated);
    }
  }, []);

  const handleFormSubmit = (formData: CycleFormData) => {
    const cycleData: CycleData = {
      lmp: new Date(formData.lmpDate),
      cycleLength: parseInt(formData.cycleLength, 10),
      periodDuration: formData.periodDuration ? parseInt(formData.periodDuration, 10) : undefined,
      ovulationDay: formData.ovulationDay ? parseInt(formData.ovulationDay, 10) : undefined,
    };

    const calculated = calculateCycleInfo(cycleData);
    setCycleInfo(calculated);
    saveCycleData(cycleData);
  };

  const handleClearData = () => {
    clearCycleData();
    setCycleInfo(null);
  };

  const getInitialFormData = (): Partial<CycleFormData> | undefined => {
    if (cycleInfo) {
      return {
        lmpDate: formatDateForInput(cycleInfo.lmp),
        cycleLength: cycleInfo.cycleLength.toString(),
      };
    }
    return undefined;
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Elixion</h1>
        <p className="tagline">Track your menstrual cycle with confidence</p>
      </header>

      <main className="app-main">
        <div className="container">
          {!cycleInfo ? (
            <div className="form-section">
              <h2>Enter Your Cycle Information</h2>
              <p className="intro-text">
                Track your menstrual cycle by providing information about your last period and
                typical cycle length. This will help calculate predictions for your next period,
                ovulation, and fertile window.
              </p>
              <CycleTrackingForm onSubmit={handleFormSubmit} initialData={getInitialFormData()} />
            </div>
          ) : (
            <div className="display-section">
              <CycleDisplay cycleInfo={cycleInfo} onClear={handleClearData} />
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Elixion. For educational purposes only.</p>
      </footer>
    </div>
  );
}

export default App;
