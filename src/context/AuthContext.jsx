import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('afishaUser');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  function login(name, email) {
    const newUser = { name, email };
    setUser(newUser);
    localStorage.setItem('afishaUser', JSON.stringify(newUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('afishaUser');
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
