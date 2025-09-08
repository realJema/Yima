'use client';

import { useState } from 'react';
import { supabase } from '@/lib/database/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DebugPage() {
  const [email, setEmail] = useState('real@gmail.com');
  const [password, setPassword] = useState('password123');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  
  // Test different email formats
  const testEmails = [
    'real@gmail.com',
    'test@example.com', 
    'user@test.co',
    'simple@domain.org',
    'test123@supabase.co'
  ];

  const testEmailValidation = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const testSupabaseSignup = async () => {
    setLoading(true);
    setResult(null);

    console.log('Testing signup with:', { email, password });

    try {
      // Test 1: Basic signup
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
      });

      console.log('Supabase response:', { data, error });
      
      if (error) {
        // Test 2: Try with different options
        console.log('First attempt failed, trying with options...');
        const { data: data2, error: error2 } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            emailRedirectTo: undefined,
            data: {
              test: true
            }
          }
        });
        
        console.log('Second attempt:', { data: data2, error: error2 });
        
        setResult({
          attempt1: { success: !error, data, error: error?.message || null },
          attempt2: { success: !error2, data: data2, error: error2?.message || null },
          errorDetails: {
            code: error?.status,
            message: error?.message,
            details: error
          },
          timestamp: new Date().toISOString()
        });
      } else {
        setResult({
          success: true,
          data,
          timestamp: new Date().toISOString()
        });
      }
    } catch (err) {
      console.error('Caught error:', err);
      setResult({
        success: false,
        error: 'Unexpected error: ' + (err as Error).message,
        catchError: err,
        timestamp: new Date().toISOString()
      });
    }

    setLoading(false);
  };

  const testSupabaseConnection = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('user_profiles').select('count').limit(1);
      setResult({
        connection: !error,
        error: error?.message || null,
        data,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      setResult({
        connection: false,
        error: 'Connection failed: ' + (err as Error).message,
        timestamp: new Date().toISOString()
      });
    }
    setLoading(false);
  };

  const checkAuthSettings = async () => {
    setLoading(true);
    try {
      // Try to get current session to check if auth is working
      const { data: session } = await supabase.auth.getSession();
      
      // Try a simple auth operation
      const { data: user } = await supabase.auth.getUser();
      
      setResult({
        authWorking: true,
        session: session.session ? 'Session exists' : 'No session',
        user: user.user ? 'User exists' : 'No user',
        supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      setResult({
        authWorking: false,
        error: 'Auth check failed: ' + (err as Error).message,
        timestamp: new Date().toISOString()
      });
    }
    setLoading(false);
  };

  const testMultipleEmails = async () => {
    setLoading(true);
    const results = [];
    
    for (const testEmail of testEmails) {
      console.log(`Testing email: ${testEmail}`);
      try {
        const { data, error } = await supabase.auth.signUp({
          email: testEmail,
          password: 'testpass123'
        });
        
        results.push({
          email: testEmail,
          success: !error,
          error: error?.message || null,
          data: data?.user ? 'User created' : 'No user'
        });
        
        // Small delay between requests
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (err) {
        results.push({
          email: testEmail,
          success: false,
          error: (err as Error).message,
          caught: true
        });
      }
    }
    
    setResult({
      testType: 'Multiple emails test',
      results,
      timestamp: new Date().toISOString()
    });
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>YIMA Debug Console</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Test Email</label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                type="email"
              />
              <p className="text-xs mt-1">
                Client validation: {testEmailValidation() ? '✅ Valid' : '❌ Invalid'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Test Password</label>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                type="password"
              />
            </div>

            <div className="flex gap-2 flex-wrap">
              <Button onClick={testSupabaseSignup} disabled={loading}>
                Test Signup
              </Button>
              <Button onClick={testSupabaseConnection} variant="outline" disabled={loading}>
                Test DB Connection
              </Button>
              <Button onClick={checkAuthSettings} variant="secondary" disabled={loading}>
                Check Auth
              </Button>
              <Button onClick={testMultipleEmails} variant="destructive" disabled={loading}>
                Test Multiple Emails
              </Button>
            </div>
            
            <div className="text-xs text-gray-600">
              <p><strong>Test Emails:</strong> {testEmails.join(', ')}</p>
            </div>

            {result && (
              <div className="mt-4 p-4 bg-gray-100 rounded-md">
                <h3 className="font-semibold mb-2">Result:</h3>
                <pre className="text-xs overflow-auto">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}

            <div className="text-xs text-gray-500 space-y-1">
              <p><strong>Supabase URL:</strong> {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
              <p><strong>Anon Key:</strong> {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20)}...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}