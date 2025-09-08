'use client';

import { useState } from 'react';
import { supabase } from '@/lib/database/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AuthTestPage() {
  const [email, setEmail] = useState('real@gmail.com');
  const [password, setPassword] = useState('password123');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const testDirectSignup = async () => {
    setLoading(true);
    setResult(null);

    console.log('=== DIRECT SUPABASE SIGNUP TEST ===');
    console.log('Email:', email);
    console.log('Password length:', password.length);

    try {
      // Most basic Supabase signup call possible
      const response = await supabase.auth.signUp({
        email,
        password
      });

      console.log('Full Supabase response:', response);

      setResult({
        success: !response.error,
        user: response.data?.user || null,
        session: response.data?.session || null,
        error: response.error?.message || null,
        errorCode: response.error?.status || null,
        errorName: response.error?.name || null,
        fullError: response.error || null,
        timestamp: new Date().toISOString()
      });

    } catch (err) {
      console.error('Caught exception:', err);
      setResult({
        success: false,
        exception: (err as Error).message,
        fullException: err,
        timestamp: new Date().toISOString()
      });
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Direct Supabase Auth Test</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <Input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="password"
              />
            </div>

            <Button onClick={testDirectSignup} disabled={loading} className="w-full">
              {loading ? 'Testing...' : 'Test Direct Supabase Signup'}
            </Button>

            {result && (
              <div className="mt-6 space-y-4">
                <div className={`p-4 rounded-md ${result.success ? 'bg-green-50' : 'bg-red-50'}`}>
                  <h3 className="font-semibold mb-2">
                    {result.success ? '✅ Success!' : '❌ Failed'}
                  </h3>
                  {result.error && (
                    <p className="text-red-700 mb-2">
                      <strong>Error:</strong> {result.error}
                    </p>
                  )}
                  {result.exception && (
                    <p className="text-red-700 mb-2">
                      <strong>Exception:</strong> {result.exception}
                    </p>
                  )}
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-semibold mb-2">Raw Response:</h4>
                  <pre className="text-xs overflow-auto max-h-96">
                    {JSON.stringify(result, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            <div className="text-xs text-gray-500 space-y-1">
              <p><strong>Environment:</strong></p>
              <p>Supabase URL: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
              <p>Anon Key: {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20)}...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}