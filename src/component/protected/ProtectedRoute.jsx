// src/component/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  // check karo user login hai ya nahi
  const isAuthenticated = localStorage.getItem("isAuthenticated");

  // agar login nahi hai to login page par bhej do
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // agar login hai to children render karo (Dashboard waghera)
  return children;
};

export default ProtectedRoute;
