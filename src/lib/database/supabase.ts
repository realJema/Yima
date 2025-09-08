import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables!');
  console.error('SUPABASE_URL:', supabaseUrl ? 'Present' : 'Missing');
  console.error('SUPABASE_ANON_KEY:', supabaseAnonKey ? 'Present' : 'Missing');
}

console.log('Supabase config:', {
  url: supabaseUrl,
  keyPresent: !!supabaseAnonKey,
  keyLength: supabaseAnonKey?.length
});

// Client-side Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  }
});

// Create a new client for each request (useful for server-side)
export const createSupabaseClient = () => 
  createClient(supabaseUrl, supabaseAnonKey);

// Database type helper for better TypeScript support
export type Database = {
  public: {
    Tables: {
      user_profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          profile_type: 'student' | 'parent' | 'teacher' | 'other';
          preferred_language: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          profile_type?: 'student' | 'parent' | 'teacher' | 'other';
          preferred_language?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          profile_type?: 'student' | 'parent' | 'teacher' | 'other';
          preferred_language?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      // Add other table types as needed
    };
  };
};