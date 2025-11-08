import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { UserProfile } from '../types/user.types';
import type { User } from '../types/user.types';
import { authService } from '../services/authService';
import { getErrorMessage } from '../services/api';

interface AuthContextData {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  switchProfile: (profile: UserProfile) => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (authService.isAuthenticated()) {
      const userData = authService.getCurrentUser();
      if (userData) {
        const mappedUser: User = {
          id: userData.id,
          nomeUsuario: userData.nomeUsuario,
          perfil: userData.perfil === 'COLETOR' ? UserProfile.COLETOR : UserProfile.RESIDENCIAL
        };
        setUser(mappedUser);
      }
    }
  }, []);

  const login = async (username: string, password: string) => {
    try {
      await authService.login(username, password);

      const userData = authService.getCurrentUser();

      if (userData) {
        const mappedUser: User = {
          id: userData.id,
          nomeUsuario: userData.nomeUsuario,
          perfil: userData.perfil === 'COLETOR' ? UserProfile.COLETOR : UserProfile.RESIDENCIAL
        };
        setUser(mappedUser);
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const switchProfile = (profile: UserProfile) => {
    if (user) {
      const updatedUser = { ...user, perfil: profile };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        switchProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
