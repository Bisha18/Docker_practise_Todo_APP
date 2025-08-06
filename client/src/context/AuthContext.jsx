import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser, registerUser, logoutUser } from '../api';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Persist user auth status across page reloads
    const user = JSON.parse(localStorage.getItem('todo-user'));
    if (user) {
      setAuthUser(user);
    }
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      const response = await registerUser(userData);
      toast.success(response.data.message);
      return response;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    }
  };

  const login = async (credentials) => {
    try {
      const response = await loginUser(credentials);
      // Backend doesn't return user data, so we create a placeholder
      const user = { email: credentials.email };
      localStorage.setItem('todo-user', JSON.stringify(user));
      setAuthUser(user);
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
      localStorage.removeItem('todo-user');
      setAuthUser(null);
      toast.success('Logged out successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Logout failed');
      // Still log out on the client-side even if server fails
      localStorage.removeItem('todo-user');
      setAuthUser(null);
    }
  };

  const value = {
    authUser,
    loading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};