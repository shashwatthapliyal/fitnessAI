# AI Fitness Trainer - Frontend

A modern React application for personalized fitness and nutrition tracking powered by AI.

## Features

- **User Authentication**: Secure login and registration
- **Personalized Diet Plans**: AI-generated meal plans based on your goals
- **Workout Plans**: Custom exercise routines with progress tracking
- **Calorie Tracking**: Real-time calorie intake monitoring
- **Analytics Dashboard**: Visual progress tracking with charts
- **Profile Management**: Comprehensive user profile with fitness goals
- **Responsive Design**: Mobile-first design with Tailwind CSS

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client with interceptors
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form handling
- **Recharts** - Data visualization
- **React Toastify** - Notifications
- **Lucide React** - Modern icons

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the frontend directory
3. Install dependencies:
   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory:
   ```
   VITE_API_URL=http://localhost:5000/api
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── common/       # Common components (Navbar, Sidebar, etc.)
│   └── charts/       # Chart components
├── pages/            # Page components
│   ├── auth/         # Authentication pages
│   ├── dashboard/    # Dashboard pages
│   ├── diet/         # Diet-related pages
│   ├── workout/      # Workout-related pages
│   └── profile/      # Profile pages
├── features/         # Redux slices
├── services/         # API services
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── layouts/          # Layout components
├── routes/           # Routing configuration
├── context/          # React context providers
└── store/            # Redux store configuration
```

## API Integration

The frontend communicates with a Node.js/Express backend API. The API endpoints include:

- Authentication (login, register, logout, refresh)
- User profile management
- Diet plans and recommendations
- Workout plans and recommendations

## State Management

Uses Redux Toolkit for state management with the following slices:

- `auth` - Authentication state
- `diet` - Diet plans and recommendations
- `workout` - Workout plans and recommendations

## Styling

- **Tailwind CSS** for utility-first styling
- **Responsive design** with mobile-first approach
- **Dark mode support** (configurable)

## Contributing

1. Follow the existing code style
2. Use meaningful commit messages
3. Test your changes thoroughly
4. Update documentation as needed

## License

This project is licensed under the MIT License.