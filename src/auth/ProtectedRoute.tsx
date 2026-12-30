
import { Navigate, Outlet } from "react-router-dom";
import { getToken, getUser } from "./auth";

interface ProtectedRouteProps {
  allowedRole?: string;
}

export default function ProtectedRoute({
  allowedRole,
}: ProtectedRouteProps) {
  const token = getToken();
  const user = getUser();

  // Check if the user is logged in
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check the user's role
  if (
    allowedRole &&
    user.role?.toLowerCase() !== allowedRole.toLowerCase()
  ) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
