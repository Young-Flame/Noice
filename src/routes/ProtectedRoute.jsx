import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAppContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children ? children : <Outlet />;
};

export default ProtectedRoute;
