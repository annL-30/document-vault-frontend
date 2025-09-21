// src/components/ProtectedRoute.js
import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token'); // check if token exists

  if (!token) {
    // if no token, redirect to login
    return <Navigate to="/" replace />;
  }

  return children; // if token exists, render the page
}

export default ProtectedRoute;
