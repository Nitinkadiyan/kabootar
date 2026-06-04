
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export type User = {
  id: string;
  username: string;
  fullName: string;
  email: string;
  avatar: string;
  role: string;
  department: string;
  joinedDate: string;
  interests?: string[];
  workspace?: string;
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: Partial<User>) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const savedUser = localStorage.getItem('teamflow_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Mock login
    const mockUser: User = {
      id: 'u1',
      username: 'sarahj',
      fullName: 'Sarah Jenkins',
      email: email,
      avatar: 'https://picsum.photos/seed/u1/200/200',
      role: 'Project Manager',
      department: 'Management',
      joinedDate: 'Dec 2023'
    };
    setUser(mockUser);
    localStorage.setItem('teamflow_user', JSON.stringify(mockUser));
    router.push('/');
  };

  const signup = async (userData: Partial<User>) => {
    const newUser: User = {
      id: `u${Date.now()}`,
      username: userData.username || 'newuser',
      fullName: userData.fullName || 'New User',
      email: userData.email || '',
      avatar: `https://picsum.photos/seed/${Date.now()}/200/200`,
      role: 'Member',
      department: 'Engineering',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      ...userData
    };
    setUser(newUser);
    localStorage.setItem('teamflow_user', JSON.stringify(newUser));
    router.push('/onboarding');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('teamflow_user');
    router.push('/login');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('teamflow_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, updateUser }}>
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
