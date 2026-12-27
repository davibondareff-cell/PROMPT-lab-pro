"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/lib/types';
// In a real app, you'd import auth from '@/lib/firebase'
// import { auth } from '@/lib/firebase';
// import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (username: string, email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy user for demonstration
const dummyUser: User = {
    id: '1',
    username: 'DemoUser',
    email: 'user@example.com',
    role: 'user',
    reputation: 100,
    createdAt: new Date().toISOString(),
};


export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would use onAuthStateChanged from Firebase
    // const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
    //   if (firebaseUser) {
    //     // You would fetch user profile from Firestore here
    //     const userProfile: User = {
    //        id: firebaseUser.uid,
    //        email: firebaseUser.email!,
    //        username: firebaseUser.displayName || 'User',
    //        // ... fetch other fields from firestore
    //     }
    //     setUser(userProfile);
    //   } else {
    //     setUser(null);
    //   }
    //   setLoading(false);
    // });
    // return () => unsubscribe();
    
    // For now, we simulate a logged-out state initially
    const session = typeof window !== 'undefined' ? sessionStorage.getItem('promptverse-user') : null;
    if (session) {
        setUser(JSON.parse(session));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    // Simulate Firebase login
    await new Promise(resolve => setTimeout(resolve, 500));
    const loggedInUser = {...dummyUser, email};
    setUser(loggedInUser);
    if(typeof window !== 'undefined') {
        sessionStorage.setItem('promptverse-user', JSON.stringify(loggedInUser));
    }
    setLoading(false);
  };

  const signup = async (username: string, email: string, pass: string) => {
    setLoading(true);
    // Simulate Firebase signup
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser = {...dummyUser, username, email, id: new Date().toISOString()};
    setUser(newUser);
    if(typeof window !== 'undefined') {
        sessionStorage.setItem('promptverse-user', JSON.stringify(newUser));
    }
    setLoading(false);
  };

  const logout = async () => {
    // Simulate Firebase logout
    setUser(null);
    if(typeof window !== 'undefined') {
        sessionStorage.removeItem('promptverse-user');
    }
  };

  const value = { user, loading, login, signup, logout };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
