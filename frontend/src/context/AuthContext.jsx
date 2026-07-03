import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('access_token'));
  const [role, setRole] = useState(localStorage.getItem('role'));

  const login = (newToken, newRole, newRefresh) => {
    localStorage.setItem('access_token', newToken);
    if (newRefresh) localStorage.setItem('refresh_token', newRefresh);
    localStorage.setItem('role', newRole);
    setToken(newToken); //update chytha react states 
    setRole(newRole);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('role');
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}    
    </AuthContext.Provider> //share authentication data ella cmponentsilkum kodkan
  );
};

export const useAuth = () => useContext(AuthContext);
