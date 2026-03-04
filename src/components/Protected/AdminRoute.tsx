import { Navigate, Outlet } from 'react-router-dom';
import { tokenService } from '../../api/tokenService';

const AdminRoute = () => {
  const userData = tokenService.getUserData();
  
  const isAdmin = userData?.role === 'ADMIN' || userData?.role?.includes('ADMIN');

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;