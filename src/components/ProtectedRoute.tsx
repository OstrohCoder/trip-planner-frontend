import { Navigate, Outlet } from 'react-router-dom';
import { useIsAuthenticated } from '../hooks';

/**
 * Wraps authenticated routes.
 * Usage in router: <Route element={<ProtectedRoute />}> ... </Route>
 */
export function ProtectedRoute() {
  const isAuth = useIsAuthenticated();
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}