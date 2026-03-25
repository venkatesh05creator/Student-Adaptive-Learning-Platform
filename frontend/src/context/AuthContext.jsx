import React, { createContext, useState, useEffect } from 'react';
import api from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      api.get('/auth/me')
        .then(res => {
          setUser(res.data.data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          logout();
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const { token: newToken, user: userData } = res.data.data;
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setUser(userData);
  };

  const register = async (userData) => {
    // Signup does not return token in our implementation. Wait, our backend /signup doesn't auto-login unless we change it.
    // Auth controller register returns user block. Let's redirect to login after signup.
    await api.post('/auth/signup', userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const updatePrefs = async (prefs) => {
    const res = await api.put('/auth/preferences', prefs);
    setUser(res.data.data);
  };

  const resetGoal = async () => {
    const res = await api.put('/auth/preferences', { goal: '', explanationStyle: '' });
    setUser(res.data.data);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updatePrefs, resetGoal }}>
      {children}
    </AuthContext.Provider>
  );
};
