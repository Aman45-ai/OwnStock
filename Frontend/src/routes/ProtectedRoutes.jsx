
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const ProtectedRoute = ({ allowedRole }) => {
  const { isLoggedIn, currentUser, accessToken } = useContext(AppContext);
  const location = useLocation();

  const token = accessToken || localStorage.getItem("accessToken");

  const storedUser = currentUser ||
    JSON.parse(localStorage.getItem("currentUser") || "null");

  const loggedIn = isLoggedIn || Boolean(token);

  if (!loggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (storedUser?.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  

  return <Outlet />;
};

export default ProtectedRoute;
