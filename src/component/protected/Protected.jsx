import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    // agar login nahi h to redirect login page
    return <Navigate to="/" replace />;
  }

  // agar login h to children component show hoga
  return children;
};

export default ProtectedRoute;
