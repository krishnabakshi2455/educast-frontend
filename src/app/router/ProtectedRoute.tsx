import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '@/store/auth.store';
import type { Role } from '@/types';

interface RoleProtectedRouteProps { allowedRoles: Role[]; }

export const RoleProtectedRoute = ({ allowedRoles }: RoleProtectedRouteProps) => {
  const { user } = useAuthStore();
  const accessToken = localStorage.getItem('accessToken');

  if (!user || !accessToken) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) {
    const redirect = user.role === 'PRINCIPAL' ? '/dashboard/principal'
      : user.role === 'TEACHER' ? '/dashboard/teacher'
        : '/dashboard/student';
    return <Navigate to={redirect} replace />;
  }
  return <Outlet />;
};

export const PublicOnlyRoute = () => {
  const { user } = useAuthStore();
  const accessToken = localStorage.getItem('accessToken');

  if (!user || !accessToken) return <Outlet />;

  const redirect = user.role === 'PRINCIPAL' ? '/dashboard/principal'
    : user.role === 'TEACHER' ? '/dashboard/teacher'
      : '/dashboard/student';
  return <Navigate to={redirect} replace />;
};
