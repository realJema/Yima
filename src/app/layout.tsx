import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth/auth-context';
import { LayoutWrapper } from '../components/layout-wrapper';

export const metadata: Metadata = {
  title: 'YIMA - Votre Plateforme Éducative d\'Archive',
  description: 'Accédez à une archive complète de questions d\'examen et de corrections pour les étudiants du Cameroun',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <AuthProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}