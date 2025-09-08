'use client';

import { useAuth } from '@/lib/auth/auth-context';
import { PlatformLayout } from '@/components/layout';
import { AuthScreen } from './auth-screen';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { user, loading } = useAuth();

  // Show loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show authentication screen if not authenticated
  if (!user) {
    return <AuthScreen />;
  }

  // Show platform layout for authenticated users
  return (
    <PlatformLayout>
      {children}
    </PlatformLayout>
  );
}