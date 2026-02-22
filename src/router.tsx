import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';

// Pages — lazy loaded
import { lazy, Suspense } from 'react';

const LoginPage        = lazy(() => import('./pages/LoginPage'));
const RegisterPage     = lazy(() => import('./pages/RegisterPage'));
const TripsListPage    = lazy(() => import('./pages/TripsListPage'));
const CreateTripPage   = lazy(() => import('./pages/CreateTripPage'));
const TripDetailPage   = lazy(() => import('./pages/TripDetailPage'));

const router = createBrowserRouter([
  // ─── Public ──────────────────────────────────────────────────────────────
  { path: '/login',    element: <Suspense><LoginPage /></Suspense> },
  { path: '/register', element: <Suspense><RegisterPage /></Suspense> },

  // ─── Protected ───────────────────────────────────────────────────────────
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/',              element: <Suspense><TripsListPage /></Suspense> },
      { path: '/trips',         element: <Suspense><TripsListPage /></Suspense> },
      { path: '/trips/new',     element: <Suspense><CreateTripPage /></Suspense> },
      { path: '/trips/:tripId', element: <Suspense><TripDetailPage /></Suspense> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}