import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Bienvenue sur <span className="text-primary">YIMA</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Votre plateforme éducative complète d'archives d'examens et de corrections au Cameroun
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/exams">
              <Button size="lg" className="text-lg px-8 py-6">
                Parcourir les Examens
              </Button>
            </Link>
            <Link href="/subscription">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Voir les Abonnements
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi choisir YIMA ?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Accédez à des milliers de sujets d'examen et de corrections détaillées des meilleurs établissements du Cameroun
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C20.832 18.477 19.246 18 17.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Archive Complète</h3>
              <p className="text-gray-600">Accédez à des milliers de sujets d'examen de tous les principaux établissements et conseils d'examen</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Corrections Détaillées</h3>
              <p className="text-gray-600">Solutions étape par étape et explications pour une meilleure compréhension</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Compatible Mobile</h3>
              <p className="text-gray-600">Étudiez n'importe où, n'importe quand avec notre plateforme optimisée pour mobile</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Accès Hors Ligne</h3>
              <p className="text-gray-600">Téléchargez le contenu pour étudier hors ligne quand Internet n'est pas disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1,234+</div>
              <div className="text-xl text-gray-600">Sujets d'Examen</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-xl text-gray-600">Établissements Couverts</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-xl text-gray-600">Matières Disponibles</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Tarifs Simples et Abordables</h2>
            <p className="text-xl text-gray-600">Choisissez l'abonnement qui vous convient le mieux</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white border rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Gratuit</h3>
              <div className="text-3xl font-bold mb-4">0 FCFA</div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✓ Accès limité aux examens</li>
                <li>✓ Recherche de base</li>
                <li>✗ Pas de corrections</li>
              </ul>
              <Button variant="outline" className="w-full">Commencer</Button>
            </div>
            
            <div className="bg-primary text-white rounded-lg p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs">Populaire</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium</h3>
              <div className="text-3xl font-bold mb-4">2,500 FCFA<span className="text-sm">/month</span></div>
              <ul className="text-sm space-y-2 mb-6">
                <li>✓ Accès complet aux examens</li>
                <li>✓ Toutes les corrections</li>
                <li>✓ Téléchargements hors ligne</li>
              </ul>
              <Button variant="secondary" className="w-full bg-white text-primary hover:bg-gray-100">
                S'abonner Maintenant
              </Button>
            </div>
            
            <div className="bg-white border rounded-lg p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">Annuel</h3>
              <div className="text-3xl font-bold mb-4">25,000 FCFA<span className="text-sm text-gray-600">/an</span></div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✓ Tout dans Premium</li>
                <li>✓ Support prioritaire</li>
                <li>✓ Accès anticipé</li>
              </ul>
              <Button variant="outline" className="w-full">S'abonner Annuellement</Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Prêt à Exceller dans vos Études ?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d'étudiants qui utilisent déjà YIMA pour améliorer leurs performances académiques
          </p>
          <Link href="/exams">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6 bg-white text-primary hover:bg-gray-100">
              Commencer à Parcourir les Examens
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}