# Elixion Demo - Parent Demographic Information System

A React + TypeScript application for collecting parent demographic and health information for gender prediction calculations.

## Features

- **Birth Date Input**: Capture parent's birth date with automatic age calculation
- **Automatic Age Calculation**: Age is calculated automatically based on birth date
- **Health Information**: Collect comprehensive health data including:
  - Blood type
  - Height and weight (with validation)
  - Chronic conditions (with dynamic list management)
  - Regular medications (with dynamic list management)
  - Smoking status
  - Exercise frequency
- **Form Validation**: Comprehensive client-side validation including:
  - Required field validation
  - Age restrictions (must be 18+)
  - Range validation for height and weight
  - Conditional validation for health conditions and medications
- **User-Friendly Interface**: Clean, responsive design with clear error messages
- **Testing**: Comprehensive test suite using Vitest

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Testing**: Vitest with React Testing Library
- **Styling**: Pure CSS with responsive design

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gumruyanzh/elixion_demo_i.git
   cd elixion_demo_i
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Project Structure

```
elixion_demo_i/
├── src/
│   ├── components/
│   │   ├── ParentDemographicForm.tsx    # Main form component
│   │   └── ParentDemographicForm.css    # Form styles
│   ├── types/
│   │   └── demographic.ts               # TypeScript type definitions
│   ├── utils/
│   │   ├── validation.ts                # Validation logic
│   │   └── __tests__/
│   │       └── validation.test.ts       # Unit tests
│   ├── App.tsx                          # Main app component
│   ├── App.css                          # Global styles
│   └── main.tsx                         # Application entry point
├── index.html                           # HTML template
├── vite.config.ts                       # Vite configuration
├── vitest.config.ts                     # Vitest configuration
├── tsconfig.json                        # TypeScript configuration
└── package.json                         # Project dependencies
```

## Form Fields

### Basic Information
- **Birth Date** (required): Parent's date of birth
- **Age**: Auto-calculated from birth date
- **Blood Type**: A+, A-, B+, B-, AB+, AB-, O+, O-
- **Height**: In centimeters (50-300 cm)
- **Weight**: In kilograms (20-500 kg)

### Health Information
- **Chronic Conditions**: Optional list of chronic health conditions
- **Regular Medications**: Optional list of medications taken regularly
- **Smoking Status**: Never, Former, or Current smoker
- **Exercise Frequency**: None, Occasional, Regular, or Frequent

## Validation Rules

- Birth date is required and must not be in the future
- Parent must be at least 18 years old
- Height must be between 50 and 300 cm (if provided)
- Weight must be between 20 and 500 kg (if provided)
- If "chronic conditions" is checked, at least one condition must be specified
- If "regular medication" is checked, at least one medication must be specified

## Contributing

Please follow the project's coding standards and include tests for new features.

## License

ISC