import { useState } from 'react';
import { authService } from '../services/api';
import { AuthContext } from './auth-context';

function getStoredUser() {
  try {
    const token = localStorage.getItem('cloudresolve_token');
    const user = localStorage.getItem('cloudresolve_user');

    return token && user ? JSON.parse(user) : null;
  } catch {
    localStorage.removeItem('cloudresolve_token');
    localStorage.removeItem('cloudresolve_user');

    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(false);

  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await authService.login(credentials);
      const { success, token, data } = response.data;

      if (!success || !token || !data) {
        throw new Error('Login failed. Please try again.');
      }

      localStorage.setItem('cloudresolve_token', token);

      localStorage.setItem(
        'cloudresolve_user',
        JSON.stringify(data)
      );

      setUser(data);

      return data;
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);

    try {
      const response = await authService.register(userData);

      return response.data;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('cloudresolve_token');
    localStorage.removeItem('cloudresolve_user');

    setUser(null);
  };

  const value = {
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}