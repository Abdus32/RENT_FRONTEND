import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AdminUser, getCurrentUser, isAuthenticated } from '../services/authService';

interface AuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  setUser: (user: AdminUser | null) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    // Check authentication on mount
    const authenticated = isAuthenticated();
    setIsAuth(authenticated);
    if (authenticated) {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }
  }, []);

  const logout = () => {
    setUser(null);
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: isAuth,
        setUser: (newUser) => {
          setUser(newUser);
          setIsAuth(!!newUser);
        },
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
