import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/auth";

export default function AuthGuard({ children }) {
  const user     = useAuthStore(s => s.user);
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
}
