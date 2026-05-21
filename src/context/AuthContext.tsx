import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

type UserRole = 'admin' | 'user';

type AuthContextType = {
  isLoggedIn: boolean;
  loading: boolean;
  role: UserRole;

  login: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  loading: true,
  role: 'user',

  login: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: any) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  const [role, setRole] = useState<UserRole>('user');

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const auth = await AsyncStorage.getItem('isLoggedIn');
        const savedRole = await AsyncStorage.getItem('role');

        if (auth === 'true') {
          setIsLoggedIn(true);
        }

        if (savedRole === 'admin' || savedRole === 'user') {
          setRole(savedRole);
        }
      } catch (e) {
        console.log('Auth load error');
      } finally {
        setLoading(false);
      }
    };

    loadAuth();
  }, []);

  const login = async (userRole: UserRole) => {
    await AsyncStorage.setItem('isLoggedIn', 'true');
    await AsyncStorage.setItem('role', userRole);

    setRole(userRole);
    setIsLoggedIn(true);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('isLoggedIn');
    await AsyncStorage.removeItem('role');

    setIsLoggedIn(false);
    setRole('user');
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        loading,
        role,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);