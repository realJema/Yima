'use client';

import { useState, useEffect } from 'react';
import { ExamFilters as ExamFiltersType } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface ExamFiltersProps {
  filters: ExamFiltersType;
  onFiltersChange: (filters: ExamFiltersType) => void;
  onSearch: () => void;
}

// Mock data for development - replace with actual API calls later
const mockYears = [
  { id: '1', year: '2024', is_current: true },
  { id: '2', year: '2023', is_current: false },
  { id: '3', year: '2022', is_current: false },
];

const mockSections = [
  { id: '1', name: 'Sciences', code: 'SCI' },
  { id: '2', name: 'Lettres', code: 'LET' },
  { id: '3', name: 'Techniques', code: 'TECH' },
];

const mockEstablishments = [
  { id: '1', name: 'Lycée de Yaoundé', type: 'public', location: 'Yaoundé' },
  { id: '2', name: 'Collège Vogt', type: 'private', location: 'Yaoundé' },
  { id: '3', name: 'Lycée de Douala', type: 'public', location: 'Douala' },
];

const mockClasses = [
  { id: '1', name: 'Terminale C', level: 13, section_id: '1' },
  { id: '2', name: 'Terminale D', level: 13, section_id: '1' },
  { id: '3', name: 'Terminale A', level: 13, section_id: '2' },
  { id: '4', name: 'Première C', level: 12, section_id: '1' },
];

const mockPeriods = [
  { id: '1', name: 'Première Séquence', code: 'SEQ1' },
  { id: '2', name: 'Deuxième Séquence', code: 'SEQ2' },
  { id: '3', name: 'Composition du Premier Trimestre', code: 'COMP1' },
  { id: '4', name: 'Baccalauréat', code: 'BAC' },
];

const mockTypes = [
  { id: '1', name: 'Épreuve Zéro', code: 'EZ' },
  { id: '2', name: 'Épreuve Officielle', code: 'EO' },
  { id: '3', name: 'Épreuve de Classe', code: 'EC' },
];

const mockSubjects = [
  { id: '1', name: 'Mathématiques', code: 'MATH' },
  { id: '2', name: 'Physique', code: 'PHY' },
  { id: '3', name: 'Chimie', code: 'CHIM' },
  { id: '4', name: 'Sciences Naturelles', code: 'SVT' },
  { id: '5', name: 'Français', code: 'FR' },
  { id: '6', name: 'Anglais', code: 'EN' },
  { id: '7', name: 'Philosophie', code: 'PHILO' },
];

export function ExamFilters({ filters, onFiltersChange, onSearch }: ExamFiltersProps) {
  const [searchTerm, setSearchTerm] = useState(filters.search || '');

  const updateFilter = (key: keyof ExamFiltersType, value: string | undefined) => {
    const newFilters = { ...filters, [key]: value };
    onFiltersChange(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters: ExamFiltersType = {};
    onFiltersChange(clearedFilters);
    setSearchTerm('');
  };

  const handleSearch = () => {
    updateFilter('search', searchTerm.trim() || undefined);
    onSearch();
  };

  // Filter classes based on selected section
  const availableClasses = mockClasses.filter(
    cls => !filters.section_id || cls.section_id === filters.section_id
  );

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Filtrer les Examens</CardTitle>
        <CardDescription>
          Utilisez les filtres ci-dessous pour trouver les examens qui vous intéressent
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search Bar */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Rechercher par titre ou mot-clé..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 px-3 py-2 border border-input rounded-md bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <Button onClick={handleSearch}>Rechercher</Button>
        </div>

        {/* Hierarchical Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Academic Year */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Année Académique</label>
            <select
              value={filters.year_id || ''}
              onChange={(e) => updateFilter('year_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Toutes les années</option>
              {mockYears.map((year) => (
                <option key={year.id} value={year.id}>
                  {year.year} {year.is_current && '(Actuelle)'}
                </option>
              ))}
            </select>
          </div>

          {/* Section */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Section</label>
            <select
              value={filters.section_id || ''}
              onChange={(e) => {
                updateFilter('section_id', e.target.value || undefined);
                // Clear class filter when section changes
                if (filters.class_id) updateFilter('class_id', undefined);
              }}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Toutes les sections</option>
              {mockSections.map((section) => (
                <option key={section.id} value={section.id}>
                  {section.name}
                </option>
              ))}
            </select>
          </div>

          {/* Establishment */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Établissement</label>
            <select
              value={filters.establishment_id || ''}
              onChange={(e) => updateFilter('establishment_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Tous les établissements</option>
              {mockEstablishments.map((establishment) => (
                <option key={establishment.id} value={establishment.id}>
                  {establishment.name}
                </option>
              ))}
            </select>
          </div>

          {/* Class */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Classe</label>
            <select
              value={filters.class_id || ''}
              onChange={(e) => updateFilter('class_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              disabled={!filters.section_id}
            >
              <option value="">Toutes les classes</option>
              {availableClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name}
                </option>
              ))}
            </select>
          </div>

          {/* Period */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Période</label>
            <select
              value={filters.period_id || ''}
              onChange={(e) => updateFilter('period_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Toutes les périodes</option>
              {mockPeriods.map((period) => (
                <option key={period.id} value={period.id}>
                  {period.name}
                </option>
              ))}
            </select>
          </div>

          {/* Type */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Type d'Épreuve</label>
            <select
              value={filters.type_id || ''}
              onChange={(e) => updateFilter('type_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Tous les types</option>
              {mockTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Matière</label>
            <select
              value={filters.subject_id || ''}
              onChange={(e) => updateFilter('subject_id', e.target.value || undefined)}
              className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">Toutes les matières</option>
              {mockSubjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters and Clear Button */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex flex-wrap gap-2">
            {Object.entries(filters).map(([key, value]) => {
              if (!value) return null;
              
              let displayValue = value;
              if (key === 'year_id') {
                displayValue = mockYears.find(y => y.id === value)?.year || value;
              } else if (key === 'section_id') {
                displayValue = mockSections.find(s => s.id === value)?.name || value;
              } else if (key === 'establishment_id') {
                displayValue = mockEstablishments.find(e => e.id === value)?.name || value;
              } else if (key === 'class_id') {
                displayValue = mockClasses.find(c => c.id === value)?.name || value;
              } else if (key === 'period_id') {
                displayValue = mockPeriods.find(p => p.id === value)?.name || value;
              } else if (key === 'type_id') {
                displayValue = mockTypes.find(t => t.id === value)?.name || value;
              } else if (key === 'subject_id') {
                displayValue = mockSubjects.find(s => s.id === value)?.name || value;
              }

              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                >
                  {displayValue}
                  <button
                    onClick={() => updateFilter(key as keyof ExamFiltersType, undefined)}
                    className="ml-1 hover:bg-primary/20 rounded-full p-0.5"
                  >
                    ×
                  </button>
                </span>
              );
            })}
          </div>
          
          {Object.values(filters).some(v => v) && (
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Effacer tout
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}