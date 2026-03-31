import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { AdminUser } from '@/types';

const MOCK_CREDENTIALS = { username: 'admin', password: 'inkwell2025' };

interface AuthContextValue {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(() => {
    try {
      const stored = sessionStorage.getItem('inkwell_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600));
    if (username === MOCK_CREDENTIALS.username && password === MOCK_CREDENTIALS.password) {
      const adminUser: AdminUser = { username, email: 'admin@inkwell.dev', role: 'admin' };
      setUser(adminUser);
      sessionStorage.setItem('inkwell_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('inkwell_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
