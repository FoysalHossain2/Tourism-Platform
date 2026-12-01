'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { User, UserRole } from '@/types/auth';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User, options?: { redirect?: boolean }) => void;
  logout: () => Promise<void>;
  redirectToRoleDashboard: (role: UserRole) => void;
  getDashboardPath: (role: UserRole) => string;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const getRoleDashboardPath = (role: UserRole): string => {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'agency':
      return '/dashboard/agency';
    case 'guide':
      return '/dashboard/guide';
    case 'tourist':
    default:
      return '/';
  }
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const redirectToRoleDashboard = useCallback(
    (role: UserRole) => {
      router.push(getRoleDashboardPath(role));
    },
    [router]
  );

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        credentials: 'include',
      });
      if (res.ok) {
        const json = await res.json();
        setUser(json.data?.user || json.data || null);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

    const login = (userData: User, options?: { redirect?: boolean }) => {
      setUser(userData);
      if (options?.redirect !== false) {
        redirectToRoleDashboard(userData.role);
      }
    };

    const logout = async () => {
      try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          credentials: 'include',
        });
      } catch (err) {
        console.error('Logout error:', err);
      } finally {
        setUser(null);
        router.push('/');
      }
    };

    return (
      <AuthContext.Provider
        value={{
          user,
          role: user?.role || null,
          isAuthenticated: !!user,
          isLoading,
          login,
          logout,
          redirectToRoleDashboard,
          getDashboardPath: getRoleDashboardPath,
          refreshUser,
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  };

  export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
      throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
  };
