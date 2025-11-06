import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { UserProfile } from '../types/user.types';
import type { User } from '../types/user.types';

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

  // Carregar usuário do localStorage ao iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = async (username: string, password: string) => {
    // TODO: Integrar com backend real quando disponível
    console.log('Login mock:', { username, password });

    // Simula delay de requisição
    await new Promise(resolve => setTimeout(resolve, 800));

    // Mock temporário - determina perfil baseado no username
    const mockUser: User = {
      id: 1,
      nomeUsuario: username,
      perfil: username.toLowerCase().includes('coletor')
        ? UserProfile.COLETOR
        : UserProfile.RESIDENCIAL
    };

    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Função para alternar perfil (apenas para desenvolvimento/teste)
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
