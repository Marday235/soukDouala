import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';
import { MOCK_USERS } from '../lib/mockData';

interface AppContextValue {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  favorites: Set<string>;
  toggleFavorite: (listingId: string) => void;
  isLoggedIn: boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUserState] = useState<User | null>(() => {
    const saved = localStorage.getItem('souktchad_user');
    if (saved) {
      try { return JSON.parse(saved); } catch { return null; }
    }
    // Demo: auto-login as first user
    return MOCK_USERS[0];
  });

  const [favorites, setFavorites] = useState<Set<string>>(() => {
    const saved = localStorage.getItem('souktchad_favorites');
    if (saved) {
      try { return new Set(JSON.parse(saved)); } catch { return new Set(); }
    }
    return new Set(['l3', 'l4']);
  });

  const setCurrentUser = (user: User | null) => {
    setCurrentUserState(user);
    if (user) {
      localStorage.setItem('souktchad_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('souktchad_user');
    }
  };

  const toggleFavorite = (listingId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(listingId)) {
        next.delete(listingId);
      } else {
        next.add(listingId);
      }
      localStorage.setItem('souktchad_favorites', JSON.stringify([...next]));
      return next;
    });
  };

  const logout = () => {
    setCurrentUser(null);
    setFavorites(new Set());
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        favorites,
        toggleFavorite,
        isLoggedIn: !!currentUser,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
