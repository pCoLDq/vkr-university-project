import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

function PrivateRoutes () {
  const accessToken = useSelector((state) => state.registerReducer.token);

  return accessToken 
    ? <Outlet />
    : <Navigate to="/auth/signin" />;
}

export default PrivateRoutes;