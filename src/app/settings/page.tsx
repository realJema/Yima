'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    language: 'fr',
    emailNotifications: true,
    smsNotifications: false,
    weeklyDigest: true,
    downloadFormat: 'pdf',
    autoDownloadCorrections: true,
    darkMode: false
  });

  const handleSave = () => {
    // TODO: Save settings
    console.log('Settings saved:', settings);
    alert('Paramètres sauvegardés avec succès!');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Paramètres</h1>
          <Button onClick={handleSave}>
            Sauvegarder les Modifications
          </Button>
        </div>
        
        <div className="space-y-6">
          {/* Language Settings */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Préférences Linguistiques</h2>
            <div className="space-y-3">
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="language" 
                  value="fr" 
                  className="mr-3"
                  checked={settings.language === 'fr'}
                  onChange={(e) => setSettings({...settings, language: e.target.value})}
                />
                <span>Français</span>
              </label>
              <label className="flex items-center">
                <input 
                  type="radio" 
                  name="language" 
                  value="en" 
                  className="mr-3"
                  checked={settings.language === 'en'}
                  onChange={(e) => setSettings({...settings, language: e.target.value})}
                />
                <span>English</span>
              </label>
            </div>
            <p className="text-sm text-gray-600 mt-3">
              La langue sera appliquée à toute l'interface utilisateur.
            </p>
          </div>
          
          {/* Notification Settings */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Notifications</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium">Notifications par email pour nouveaux examens</span>
                  <p className="text-sm text-gray-600">Recevoir des alertes quand de nouveaux examens sont ajoutés</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={settings.emailNotifications}
                    onChange={(e) => setSettings({...settings, emailNotifications: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium">Notifications SMS pour les mises à jour d'abonnement</span>
                  <p className="text-sm text-gray-600">Alertes par SMS pour les changements d'abonnement</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={settings.smsNotifications}
                    onChange={(e) => setSettings({...settings, smsNotifications: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium">Résumé hebdomadaire par email</span>
                  <p className="text-sm text-gray-600">Recevoir un résumé de vos activités chaque semaine</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={settings.weeklyDigest}
                    onChange={(e) => setSettings({...settings, weeklyDigest: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
          
          {/* Download Settings */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Préférences de Téléchargement</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Format de téléchargement par défaut
                </label>
                <select 
                  value={settings.downloadFormat}
                  onChange={(e) => setSettings({...settings, downloadFormat: e.target.value})}
                  className="w-full max-w-xs px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="pdf">PDF</option>
                  <option value="docx">Document Word</option>
                  <option value="png">Image (PNG)</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-medium">Téléchargement automatique des corrections</span>
                  <p className="text-sm text-gray-600">Télécharger automatiquement les corrections avec les examens</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="sr-only peer"
                    checked={settings.autoDownloadCorrections}
                    onChange={(e) => setSettings({...settings, autoDownloadCorrections: e.target.checked})}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Apparence</h2>
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium">Mode sombre</span>
                <p className="text-sm text-gray-600">Basculer vers un thème sombre pour une meilleure lecture nocturne</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer"
                  checked={settings.darkMode}
                  onChange={(e) => setSettings({...settings, darkMode: e.target.checked})}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
          
          {/* Privacy & Security */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4">Confidentialité et Sécurité</h2>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                📥 Exporter mes données
              </Button>
              <Button variant="outline" className="w-full justify-start">
                🔐 Changer le mot de passe
              </Button>
              <Button variant="outline" className="w-full justify-start">
                📱 Gérer les sessions actives
              </Button>
            </div>
          </div>
          
          {/* Account Management */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-xl font-semibold mb-4 text-red-600">Gestion du Compte</h2>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
              <h3 className="font-medium text-red-800 mb-2">Zone Dangereuse</h3>
              <p className="text-sm text-red-700 mb-4">
                Ces actions sont irréversibles. Assurez-vous de bien comprendre les conséquences avant de continuer.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full text-red-600 border-red-300 hover:bg-red-50">
                  🚫 Désactiver temporairement le compte
                </Button>
                <Button variant="destructive" className="w-full">
                  🗑️ Supprimer définitivement le compte
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}