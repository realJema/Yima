'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/lib/database/supabase';
import { UserProfile } from '@/types/database';
import { MockAuth, MockUser, MockSession } from './mock-auth';

interface AuthContextType {
  user: User | MockUser | null;
  profile: UserProfile | null;
  session: Session | MockSession | null;
  loading: boolean;
  isMockMode: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, profileData: Partial<UserProfile>) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | MockUser | null>({
    id: 'disabled-auth-user',
    email: 'user@example.com',
    created_at: new Date().toISOString()
  } as MockUser);
  const [profile, setProfile] = useState<UserProfile | null>({
    id: 'disabled-auth-user',
    email: 'user@example.com',
    full_name: 'Test User',
    profile_type: 'student',
    preferred_language: 'en',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  });
  const [session, setSession] = useState<Session | MockSession | null>({
    access_token: 'disabled-token',
    refresh_token: 'disabled-refresh',
    expires_in: 3600,
    user: {
      id: 'disabled-auth-user',
      email: 'user@example.com',
      created_at: new Date().toISOString()
    }
  } as MockSession);
  const [loading, setLoading] = useState(false);
  const [isMockMode, setIsMockMode] = useState(true);

  useEffect(() => {
    // Auth system is disabled - no initialization needed
    console.log('Auth system disabled - using default authenticated state');
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      console.log('Fetching profile for user:', userId);
      
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
        // Don't fail if profile doesn't exist, just continue without profile
        if (error.code !== 'PGRST116') { // PGRST116 is "not found" error
          console.warn('Profile fetch error (non-critical):', error.message);
        }
      } else {
        console.log('Profile fetched successfully');
        setProfile(data);
      }
    } catch (error) {
      console.error('Unexpected error fetching profile:', error);
    } finally {
      console.log('Setting loading to false');
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    console.log('Auth disabled - sign in bypassed');
    return {};
  };

  const signUp = async (
    email: string, 
    password: string, 
    profileData: Partial<UserProfile>
  ) => {
    console.log('Auth disabled - sign up bypassed');
    return {};
  };

  const signOut = async () => {
    console.log('Auth disabled - sign out bypassed');
    // Keep user logged in
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    console.log('Auth disabled - profile update bypassed');
    return {};
  };

  const value = {
    user,
    profile,
    session,
    loading,
    isMockMode,
    signIn,
    signUp,
    signOut,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}