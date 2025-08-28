import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { mockUser } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isLoading: boolean;
  updateProfile: (data: Partial<Pick<User, 'avatar' | 'country' | 'phone' | 'name'>>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const PREFS_KEY = (email: string) => `user-prefs:${email}`;


  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('auth-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Allowed credentials
      const isValid = (
        (email === 'h2ogroup04@gmail.com' || email === 'fawzi_abumoghli@aj-group.com') &&
        password === 'Anees417#'
      );
      
      if (!isValid) {
        return { success: false, message: 'Invalid email or password' };
      }

      // Authentication successful. Force settings email to h2ogroup04@gmail.com
      const baseUser: User = {
        ...mockUser,
        email: 'h2ogroup04@gmail.com',
      };
      // Load saved preferences for persistence across sessions
      const savedPrefsRaw = localStorage.getItem(PREFS_KEY('h2ogroup04@gmail.com'));
      const savedPrefs = savedPrefsRaw ? JSON.parse(savedPrefsRaw) : {};
      const userData: User = { ...baseUser, ...savedPrefs };
      setUser(userData);
      localStorage.setItem('auth-user', JSON.stringify(userData));
      return { success: true };
      
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth-user');
  };

  const updateProfile = (data: Partial<Pick<User, 'avatar' | 'country' | 'phone' | 'name'>>) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...data } as User;
      localStorage.setItem('auth-user', JSON.stringify(updated));
      // Persist preferences under a stable key so they survive logout/login
      localStorage.setItem(PREFS_KEY('h2ogroup04@gmail.com'), JSON.stringify({
        avatar: updated.avatar,
        country: updated.country,
        phone: updated.phone,
        name: updated.name,
      }));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};