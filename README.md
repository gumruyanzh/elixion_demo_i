# Elixion - Menstrual Cycle Tracker

A modern, user-friendly web application for tracking menstrual cycle data including Last Menstrual Period (LMP), cycle length, and ovulation timing.

## Features

- **Cycle Data Input**: Easy-to-use form for entering menstrual cycle information
  - Last Menstrual Period (LMP) date
  - Average cycle length (21-35 days)
  - Period duration (optional)
  - Ovulation day (optional, defaults to 14 days before next period)

- **Cycle Calculations**: Automatic calculation of:
  - Next expected period date
  - Estimated ovulation date
  - Fertile window (5 days before to 1 day after ovulation)
  - Current cycle day
  - Days until next period

- **Data Persistence**: Cycle data is saved locally in browser storage
- **Data Validation**: Comprehensive validation to ensure accurate data entry
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe code
- **Vite** - Fast build tool and development server
- **Vitest** - Unit testing framework
- **CSS3** - Modern styling with gradients and responsive design

## Getting Started

### Prerequisites

- Node.js 16 or higher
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

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run unit tests
- `npm run test:ui` - Run tests with UI
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Project Structure

```
src/
├── components/          # React components
│   ├── CycleTrackingForm.tsx    # Form for entering cycle data
│   └── CycleDisplay.tsx         # Display calculated cycle information
├── types/              # TypeScript type definitions
│   └── cycle.ts        # Cycle-related types and interfaces
├── utils/              # Utility functions
│   ├── cycleCalculations.ts    # Cycle calculation logic
│   ├── validation.ts           # Form validation
│   └── storage.ts              # LocalStorage operations
├── App.tsx             # Main application component
├── App.css             # Application styles
└── main.tsx            # Application entry point
```

## Usage

1. **Enter Your Cycle Information**
   - Enter the first day of your last menstrual period
   - Specify your average cycle length (default: 28 days)
   - Optionally add period duration and ovulation day

2. **View Your Cycle Information**
   - See your current cycle day
   - Check when your next period is expected
   - View your fertile window dates
   - See estimated ovulation date

3. **Update or Clear Data**
   - Click "Clear Data" to remove saved information
   - Enter new data to recalculate predictions

## Testing

The application includes comprehensive unit tests for:
- Form validation logic
- Cycle calculation algorithms
- Local storage operations

Run tests with:
```bash
npm test
```

## Data Privacy

- All data is stored locally in your browser
- No data is sent to external servers
- Clear your browser data to remove all saved information

## Medical Disclaimer

This application is for educational and informational purposes only. It should not be used as:
- A sole method of contraception
- A medical diagnostic tool
- A replacement for professional medical advice

Always consult with a healthcare provider for personalized medical advice.

## Issue CGPC-2 Implementation

This implementation addresses issue CGPC-2: "User can track menstrual cycle data"

### Requirements Met

- Users can input Last Menstrual Period (LMP) date
- Users can specify cycle length
- Users can track ovulation timing
- System calculates and displays cycle predictions
- Data is validated for accuracy
- Information is persisted locally

### Features Implemented

1. **Type-safe data models** - Comprehensive TypeScript interfaces for cycle data
2. **Form validation** - Robust validation with helpful error messages
3. **Cycle calculations** - Accurate calculation of cycle phases and dates
4. **Persistent storage** - LocalStorage integration for data persistence
5. **Responsive UI** - Beautiful, mobile-friendly interface
6. **Unit tests** - Comprehensive test coverage for core functionality

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is for demonstration purposes.

## Acknowledgments

- Built with React and TypeScript
- Styled with modern CSS3 features
- Tested with Vitest
