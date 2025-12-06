# Smart Student TimeSheet System

A React-based timesheet application for students to view their class schedules with real-time class status highlighting.

## Features

- 📅 View student schedule by entering Student ID
- 🎯 Automatic detection and highlighting of current/next class
- 🔒 SessionID-based authentication (encrypted timestamp + ID)
- 🏗️ Clean architecture with Design Patterns:
  - **Strategy Pattern** for data layer (contracts and concretes)
  - **Façade Pattern** for business logic layer
- ⚡ Lazy loading for optimized performance
- 🎨 Modern, responsive UI
- 📝 Fully typed with TypeScript (no `any` types)
- 🧩 No HTTP calls in components (all in data layer)

## Project Structure

```
src/
├── components/          # React components (with lazy loading)
│   ├── StudentForm.tsx
│   ├── TimesheetTable.tsx
│   └── ErrorMessage.tsx
├── data/               # Data layer (Strategy Pattern)
│   ├── contracts/      # Interfaces
│   │   └── IApiService.ts
│   └── concretes/      # Implementations
│       └── MockApiService.ts
├── business/           # Business logic (Façade Pattern)
│   └── TimesheetFacade.ts
├── types/              # TypeScript interfaces
│   └── interfaces.ts
├── utils/              # Utility functions
│   ├── encryption.ts
│   └── dateUtils.ts
├── styles/             # CSS styles
│   └── index.css
├── App.tsx             # Main application component
└── main.tsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FE_Etisalat_UAE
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

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. Enter a Student ID in the input field
2. Click "Get Schedule" to fetch the timesheet
3. View the schedule table with highlighted current/next classes:
   - **Green**: Current class (happening now)
   - **Yellow**: Next class (upcoming today)
   - **Blue**: Upcoming classes
   - **Gray**: Past classes

## Available Student IDs

For testing, use these Student IDs:
- `12345` - Ahmed Ali
- `67890` - Fatima Hassan

## API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation.

### Postman Collection

Import `postman_collection.json` into Postman to test the API endpoints.

## Architecture Patterns

### Strategy Pattern

The data layer uses the Strategy pattern with:
- **Contract**: `IApiService` interface
- **Concrete Implementation**: `MockApiService` class

This allows easy swapping of API implementations (mock, real API, etc.) without changing business logic.

### Façade Pattern

The `TimesheetFacade` class provides a simplified interface to:
- API service calls
- Business logic (class status determination)
- Data transformation

Components interact only with the Facade, not directly with the data layer.

## Code Quality

- ✅ No `any` types - fully typed with TypeScript
- ✅ No HTTP calls in components
- ✅ All attributes properly initialized
- ✅ Request/Response mapped to interfaces
- ✅ Lazy loading for optimization
- ✅ OOP, scalable, and optimized code style
- ✅ Clean, readable code following best practices

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling

## License

This project is part of a technical assessment.

## Author

Developed as per Smart Student TimeSheet task requirements.