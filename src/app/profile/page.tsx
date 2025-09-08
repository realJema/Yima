'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    profileType: 'student',
    phone: '+237 6 XX XX XX XX',
    school: 'Lycée de Yaoundé',
    class: 'Terminale C'
  });

  const handleSave = () => {
    // TODO: Save profile data
    setIsEditing(false);
    console.log('Profile saved:', formData);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Mon Profil</h1>
          <Button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            variant={isEditing ? "default" : "outline"}
          >
            {isEditing ? 'Enregistrer' : 'Modifier'}
          </Button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Info */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Informations Personnelles</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nom Complet
                  </label>
                  {isEditing ? (
                    <Input
                      value={formData.fullName}
                      onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    />
                  ) : (
                    <div className="bg-gray-50 px-3 py-2 rounded-md">
                      {formData.fullName}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="bg-gray-100 px-3 py-2 rounded-md text-gray-600">
                    {formData.email}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  {isEditing ? (
                    <Input
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  ) : (
                    <div className="bg-gray-50 px-3 py-2 rounded-md">
                      {formData.phone}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type de Profil
                  </label>
                  {isEditing ? (
                    <select 
                      value={formData.profileType}
                      onChange={(e) => setFormData({...formData, profileType: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    >
                      <option value="student">Étudiant</option>
                      <option value="teacher">Enseignant</option>
                      <option value="parent">Parent</option>
                      <option value="other">Autre</option>
                    </select>
                  ) : (
                    <div className="bg-gray-50 px-3 py-2 rounded-md">
                      {formData.profileType === 'student' ? 'Étudiant' : 
                       formData.profileType === 'teacher' ? 'Enseignant' :
                       formData.profileType === 'parent' ? 'Parent' : 'Autre'}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Academic Info */}
            <div className="bg-white rounded-lg border p-6">
              <h2 className="text-xl font-semibold mb-4">Informations Académiques</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    École/Établissement
                  </label>
                  {isEditing ? (
                    <Input
                      value={formData.school}
                      onChange={(e) => setFormData({...formData, school: e.target.value})}
                    />
                  ) : (
                    <div className="bg-gray-50 px-3 py-2 rounded-md">
                      {formData.school}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Classe
                  </label>
                  {isEditing ? (
                    <Input
                      value={formData.class}
                      onChange={(e) => setFormData({...formData, class: e.target.value})}
                    />
                  ) : (
                    <div className="bg-gray-50 px-3 py-2 rounded-md">
                      {formData.class}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Picture */}
            <div className="bg-white rounded-lg border p-6 text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-gray-600">
                  {formData.fullName.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <h3 className="font-semibold">{formData.fullName}</h3>
              <p className="text-sm text-gray-600 mb-4">{formData.email}</p>
              <Button variant="outline" size="sm">
                Changer la Photo
              </Button>
            </div>
            
            {/* Subscription Status */}
            <div className="bg-white rounded-lg border p-6">
              <h3 className="text-lg font-semibold mb-3">Statut d'Abonnement</h3>
              <div className="p-4 bg-gray-50 rounded-lg mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Plan Gratuit</span>
                  <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded text-xs">
                    GRATUIT
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  Accès limité à l'archive d'examens
                </p>
                <Button size="sm" className="w-full">
                  Passer au Premium
                </Button>
              </div>
              
              {/* Usage Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Téléchargements ce mois:</span>
                  <span className="font-medium">3 / 5</span>
                </div>
                <div className="flex justify-between">
                  <span>Corrections consultées:</span>
                  <span className="font-medium">0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}