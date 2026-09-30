# School Management System - Frontend

A modern React + TypeScript frontend for the School Management System.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router v6** - Routing
- **React Query** - Data fetching
- **Zustand** - State management
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173` and will proxy API requests to `http://localhost:9090`.

## Features

- **Authentication** - JWT-based login/register
- **Role-Based Dashboards** - Admin, Teacher, and Student views
- **Responsive Design** - Mobile-first approach
- **Dark Mode** - Premium dark theme with glassmorphism
- **Type-Safe** - Full TypeScript coverage

## Folder Structure

```
src/
├── api/            # API client and endpoints
├── components/     # Reusable components
├── pages/          # Page components
├── store/          # Zustand stores
├── types/          # TypeScript types
└── main.tsx        # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

The backend API URL is configured in `vite.config.ts` and defaults to `http://localhost:9090/api`.

## License

Apache 2.0
