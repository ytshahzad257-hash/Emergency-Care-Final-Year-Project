import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Auth Context
const AuthContext = createContext();

// Auth Provider Component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize auth state from localStorage and cookies
  useEffect(() => {
    const initializeAuth = () => {
      try {
        // Check localStorage first
        const storedToken = localStorage.getItem('token');
        const storedUserName = localStorage.getItem('userName');
        const storedUserRole = localStorage.getItem('userRole');
        const storedUserId = localStorage.getItem('_id');

        if (storedToken && storedUserName && storedUserRole) {
          setUser({
            id: storedUserId,
            name: storedUserName,
            role: storedUserRole,
            token: storedToken,
          });
          setIsLoggedIn(true);
        } else {
          // Check cookies if localStorage is empty
          const userCookie = getCookie('user');
          if (userCookie) {
            const decodedUser = JSON.parse(decodeURIComponent(userCookie));
            const token = getCookie('token');
            setUser({
              id: decodedUser._id || decodedUser.id,
              name: decodedUser.name,
              role: decodedUser.role,
              token: token,
            });
            setIsLoggedIn(true);
          }
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        setUser(null);
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Get cookie helper
  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  };

  // Login function
  const login = (userData) => {
    const newUser = {
      id: userData._id || userData.id,
      name: userData.name || userData.username,
      role: userData.role,
      token: userData.token,
    };
    setUser(newUser);
    setIsLoggedIn(true);

    // Store in localStorage
    localStorage.setItem('token', newUser.token);
    localStorage.setItem('userName', newUser.name);
    localStorage.setItem('userRole', newUser.role);
    localStorage.setItem('_id', newUser.id);
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);

    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    localStorage.removeItem('_id');

    // Clear cookies
    document.cookie.split(';').forEach((cookie) => {
      const [name] = cookie.split('=');
      if (name) {
        document.cookie = `${name.trim()}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
      }
    });
  };

  // Check if user has specific role
  const hasRole = (role) => {
    if (!user) return false;
    return user.role === role;
  };

  // Check if user is admin
  const isAdmin = () => {
    return hasRole('admin');
  };

  const value = {
    user,
    isLoggedIn,
    isLoading,
    login,
    logout,
    hasRole,
    isAdmin,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
