import { Navigate, Outlet } from 'react-router-dom';
import { tokenService } from '../../api/tokenService';

const ProtectedRoute = () => {
  const isAuthenticated = !!tokenService.getAccessToken();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;