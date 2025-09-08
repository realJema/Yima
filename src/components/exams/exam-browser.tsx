'use client';

import { useState, useCallback } from 'react';
import { ExamFilters as ExamFiltersType, Exam } from '@/types/database';
import { ExamFilters } from './exam-filters';
import { ExamList } from './exam-list';
import { Button } from '@/components/ui/button';

// Mock exam data for development
const mockExams: Exam[] = [
  {
    id: '1',
    title: 'Épreuve de Mathématiques - Terminale C',
    year_id: '1',
    section_id: '1',
    establishment_id: '1',
    class_id: '1',
    period_id: '4',
    type_id: '2',
    subject_id: '1',
    duration_minutes: 240,
    coefficient: 6,
    total_questions: 5,
    total_points: 80,
    requires_subscription: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    year: { id: '1', year: '2024', is_current: true, created_at: new Date().toISOString() },
    section: { id: '1', name: 'Sciences', code: 'SCI', created_at: new Date().toISOString() },
    establishment: { id: '1', name: 'Lycée de Yaoundé', type: 'public', location: 'Yaoundé', created_at: new Date().toISOString() },
    class: { id: '1', name: 'Terminale C', level: 13, section_id: '1', created_at: new Date().toISOString() },
    period: { id: '4', name: 'Baccalauréat', code: 'BAC', created_at: new Date().toISOString() },
    type: { id: '2', name: 'Épreuve Officielle', code: 'EO', created_at: new Date().toISOString() },
    subject: { id: '1', name: 'Mathématiques', code: 'MATH', created_at: new Date().toISOString() },
    corrections: [
      {
        id: '1',
        exam_id: '1',
        title: 'Correction détaillée',
        file_url: '/corrections/math-terminale-c.pdf',
        requires_subscription: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
    ]
  },
  {
    id: '2',
    title: 'Épreuve de Physique - Terminale D',
    year_id: '1',
    section_id: '1',
    establishment_id: '1',
    class_id: '2',
    period_id: '3',
    type_id: '1',
    subject_id: '2',
    duration_minutes: 180,
    coefficient: 4,
    total_questions: 8,
    total_points: 60,
    requires_subscription: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    year: { id: '1', year: '2024', is_current: true, created_at: new Date().toISOString() },
    section: { id: '1', name: 'Sciences', code: 'SCI', created_at: new Date().toISOString() },
    establishment: { id: '1', name: 'Lycée de Yaoundé', type: 'public', location: 'Yaoundé', created_at: new Date().toISOString() },
    class: { id: '2', name: 'Terminale D', level: 13, section_id: '1', created_at: new Date().toISOString() },
    period: { id: '3', name: 'Composition du Premier Trimestre', code: 'COMP1', created_at: new Date().toISOString() },
    type: { id: '1', name: 'Épreuve Zéro', code: 'EZ', created_at: new Date().toISOString() },
    subject: { id: '2', name: 'Physique', code: 'PHY', created_at: new Date().toISOString() },
    corrections: []
  },
  {
    id: '3',
    title: 'Épreuve de Français - Terminale A',
    year_id: '2',
    section_id: '2',
    establishment_id: '2',
    class_id: '3',
    period_id: '1',
    type_id: '3',
    subject_id: '5',
    duration_minutes: 120,
    coefficient: 5,
    total_questions: 3,
    total_points: 50,
    requires_subscription: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    year: { id: '2', year: '2023', is_current: false, created_at: new Date().toISOString() },
    section: { id: '2', name: 'Lettres', code: 'LET', created_at: new Date().toISOString() },
    establishment: { id: '2', name: 'Collège Vogt', type: 'private', location: 'Yaoundé', created_at: new Date().toISOString() },
    class: { id: '3', name: 'Terminale A', level: 13, section_id: '2', created_at: new Date().toISOString() },
    period: { id: '1', name: 'Première Séquence', code: 'SEQ1', created_at: new Date().toISOString() },
    type: { id: '3', name: 'Épreuve de Classe', code: 'EC', created_at: new Date().toISOString() },
    subject: { id: '5', name: 'Français', code: 'FR', created_at: new Date().toISOString() },
    corrections: [
      {
        id: '2',
        exam_id: '3',
        title: 'Corrigé type',
        file_url: '/corrections/francais-terminale-a.pdf',
        requires_subscription: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
    ]
  },
];

export function ExamBrowser() {
  const [filters, setFilters] = useState<ExamFiltersType>({});
  const [filteredExams, setFilteredExams] = useState<Exam[]>(mockExams);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const handleFiltersChange = useCallback((newFilters: ExamFiltersType) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback(async () => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Apply filters to mock data
      let filtered = mockExams;
      
      if (filters.year_id) {
        filtered = filtered.filter(exam => exam.year_id === filters.year_id);
      }
      if (filters.section_id) {
        filtered = filtered.filter(exam => exam.section_id === filters.section_id);
      }
      if (filters.establishment_id) {
        filtered = filtered.filter(exam => exam.establishment_id === filters.establishment_id);
      }
      if (filters.class_id) {
        filtered = filtered.filter(exam => exam.class_id === filters.class_id);
      }
      if (filters.period_id) {
        filtered = filtered.filter(exam => exam.period_id === filters.period_id);
      }
      if (filters.type_id) {
        filtered = filtered.filter(exam => exam.type_id === filters.type_id);
      }
      if (filters.subject_id) {
        filtered = filtered.filter(exam => exam.subject_id === filters.subject_id);
      }
      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filtered = filtered.filter(exam => 
          exam.title.toLowerCase().includes(searchTerm) ||
          exam.subject?.name.toLowerCase().includes(searchTerm) ||
          exam.establishment?.name.toLowerCase().includes(searchTerm)
        );
      }
      
      setFilteredExams(filtered);
    } catch (error) {
      console.error('Error searching exams:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const handleViewExam = useCallback((examId: string) => {
    console.log('Viewing exam:', examId);
    // TODO: Navigate to exam detail page
    alert(`Affichage de l'examen ${examId} (fonctionnalité à implémenter)`);
  }, []);

  const handleDownloadExam = useCallback((examId: string) => {
    console.log('Downloading exam:', examId);
    // TODO: Handle download logic
    const exam = filteredExams.find(e => e.id === examId);
    if (exam?.requires_subscription) {
      alert(`Cet examen nécessite un abonnement premium`);
    } else {
      alert(`Téléchargement de l'examen ${examId} (fonctionnalité à implémenter)`);
    }
  }, [filteredExams]);

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Archive des Examens</h1>
          <p className="text-muted-foreground mt-1">
            Recherchez et consultez les sujets d'examen et leurs corrections
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
          >
            {showFilters ? 'Masquer' : 'Afficher'} les filtres
          </Button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <ExamFilters
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onSearch={handleSearch}
        />
      )}

      {/* Results */}
      <ExamList
        exams={filteredExams}
        loading={loading}
        onViewExam={handleViewExam}
        onDownloadExam={handleDownloadExam}
        showSubscriptionPrompts={true}
      />
    </div>
  );
}