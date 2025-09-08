'use client';

import { useState } from 'react';
import { Exam } from '@/types/database';
import { ExamCard } from './exam-card';
import { Button } from '@/components/ui/button';

interface ExamListProps {
  exams: Exam[];
  loading?: boolean;
  onViewExam: (examId: string) => void;
  onDownloadExam?: (examId: string) => void;
  onLoadMore?: () => void;
  hasMore?: boolean;
  showSubscriptionPrompts?: boolean;
}

export function ExamList({
  exams,
  loading = false,
  onViewExam,
  onDownloadExam,
  onLoadMore,
  hasMore = false,
  showSubscriptionPrompts = false
}: ExamListProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  if (loading && exams.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement des examens...</p>
        </div>
      </div>
    );
  }

  if (exams.length === 0 && !loading) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📚</div>
        <h3 className="text-lg font-semibold mb-2">Aucun examen trouvé</h3>
        <p className="text-muted-foreground mb-4">
          Essayez de modifier vos critères de recherche ou vérifiez les filtres appliqués.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* View Mode Toggle and Results Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm text-muted-foreground">
            {exams.length} examen{exams.length > 1 ? 's' : ''} trouvé{exams.length > 1 ? 's' : ''}
          </span>
          
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-1 bg-muted rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Vue en grille"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              title="Vue en liste"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Exam Cards */}
      <div className={`grid gap-4 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1'
      }`}>
        {exams.map((exam) => (
          <ExamCard
            key={exam.id}
            exam={exam}
            onViewExam={onViewExam}
            onDownload={onDownloadExam}
            showSubscriptionPrompt={showSubscriptionPrompts}
          />
        ))}
      </div>

      {/* Loading More Indicator */}
      {loading && exams.length > 0 && (
        <div className="flex items-center justify-center py-6">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mr-2"></div>
          <span className="text-sm text-muted-foreground">Chargement...</span>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && !loading && onLoadMore && (
        <div className="flex justify-center py-6">
          <Button onClick={onLoadMore} variant="outline">
            Charger plus d'examens
          </Button>
        </div>
      )}

      {/* End of Results Indicator */}
      {!hasMore && exams.length > 10 && (
        <div className="text-center py-6">
          <p className="text-sm text-muted-foreground">
            Fin des résultats • {exams.length} examen{exams.length > 1 ? 's' : ''} au total
          </p>
        </div>
      )}
    </div>
  );
}