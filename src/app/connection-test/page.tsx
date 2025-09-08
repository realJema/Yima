'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/database/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ConnectionTestPage() {
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const addResult = (test: string, result: any) => {
    setResults(prev => [...prev, { 
      test, 
      result, 
      timestamp: new Date().toISOString() 
    }]);
  };

  const testEnvironmentVariables = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
    addResult('Environment Variables', {
      supabaseUrl: url ? 'Present' : 'Missing',
      anonKey: key ? `Present (${key.length} chars)` : 'Missing',
      urlValue: url,
      keyPreview: key ? key.substring(0, 20) + '...' : 'None'
    });
  };

  const testSupabaseConnection = async () => {
    try {
      const { data, error } = await supabase.from('user_profiles').select('count').limit(1);
      addResult('Database Connection', {
        success: !error,
        error: error?.message || null,
        data: data || null
      });
    } catch (err) {
      addResult('Database Connection', {
        success: false,
        exception: (err as Error).message
      });
    }
  };

  const testAuthConnection = async () => {
    try {
      const { data, error } = await supabase.auth.getSession();
      addResult('Auth Connection', {
        success: !error,
        session: data.session ? 'Session exists' : 'No session',
        error: error?.message || null
      });
    } catch (err) {
      addResult('Auth Connection', {
        success: false,
        exception: (err as Error).message
      });
    }
  };

  const runAllTests = async () => {
    setLoading(true);
    setResults([]);
    
    testEnvironmentVariables();
    await testSupabaseConnection();
    await testAuthConnection();
    
    setLoading(false);
  };

  useEffect(() => {
    // Run tests on mount
    runAllTests();
  }, []);

  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>YIMA Connection Diagnostic</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={runAllTests} disabled={loading} className="w-full">
              {loading ? 'Running Tests...' : 'Run All Tests'}
            </Button>

            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{result.test}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(result.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto">
                    {JSON.stringify(result.result, null, 2)}
                  </pre>
                </div>
              ))}
            </div>

            {results.length === 0 && !loading && (
              <p className="text-center text-gray-500">No tests run yet.</p>
            )}
          </CardContent>
        </Card>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Quick Fixes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button 
                variant="outline" 
                onClick={() => window.location.href = '/'} 
                className="w-full"
              >
                Go Back to App
              </Button>
              <Button 
                variant="outline" 
                onClick={() => window.location.reload()} 
                className="w-full"
              >
                Reload Page
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  localStorage.clear();
                  sessionStorage.clear();
                  window.location.reload();
                }} 
                className="w-full"
              >
                Clear Storage & Reload
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}