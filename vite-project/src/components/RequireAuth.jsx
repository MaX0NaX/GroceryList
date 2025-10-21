import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isLoggedIn } from "../utils/api";

export default function RequireAuth() {
  const authed = isLoggedIn();
  const location = useLocation();

  if (!authed) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }
  return <Outlet />;
}
