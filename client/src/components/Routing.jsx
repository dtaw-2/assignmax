import { Outlet, Navigate } from "react-router-dom";
import { useUser } from "../context/AuthContext";
export const ProtectedRoutes = () => {
  const { user, loading } = useUser();
  if (loading) return null;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export const RestrictedRoutes = () => {
  const { user, loading } = useUser();
  if (loading) return null;
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
};
