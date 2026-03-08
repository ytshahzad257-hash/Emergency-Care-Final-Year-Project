import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Protects routes from unauthorized access
 * 
 * @param {Object} props
 * @param {ReactElement} props.children - Component to render if authorized
 * @param {string} props.requireRole - Required role (default: 'admin')
 * @param {string} props.redirectPath - Path to redirect if unauthorized (default: '/')
 */
const ProtectedRoute = ({
  children,
  requireRole = 'admin',
  redirectPath = '/',
}) => {
  const { isLoggedIn, hasRole, isLoading } = useAuth();

  // Show loading state if auth is still initializing
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  // If not logged in, redirect to login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but doesn't have required role, redirect
  if (!hasRole(requireRole)) {
    return <Navigate to={redirectPath} replace />;
  }

  // User is authorized, render the component
  return children;
};

export default ProtectedRoute;
