import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'ff_user_v1';
const AuthContext = createContext(null);

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const login = useCallback(({ name, email }) => {
    const cleanEmail = String(email || '').trim();
    const fallbackName = cleanEmail.split('@')[0] || 'Guest';
    const displayName =
      name && name.trim().length >= 2
        ? name.trim()
        : fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1);
    setUser({ name: displayName, email: cleanEmail });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
