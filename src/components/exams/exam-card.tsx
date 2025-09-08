'use client';

import { Exam } from '@/types/database';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface ExamCardProps {
  exam: Exam;
  onViewExam: (examId: string) => void;
  onDownload?: (examId: string) => void;
  showSubscriptionPrompt?: boolean;
}

export function ExamCard({ exam, onViewExam, onDownload, showSubscriptionPrompt }: ExamCardProps) {
  const handleViewClick = () => {
    onViewExam(exam.id);
  };

  const handleDownloadClick = () => {
    if (onDownload) {
      onDownload(exam.id);
    }
  };

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-md hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2 line-clamp-2">
              {exam.title}
            </CardTitle>
            <CardDescription className="text-sm">
              {exam.year?.year} • {exam.section?.name} • {exam.class?.name}
            </CardDescription>
          </div>
          {exam.requires_subscription && (
            <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full shrink-0 ml-2">
              Premium
            </span>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3">
          {/* Exam Metadata */}
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center text-gray-600">
              <span className="font-medium">Établissement:</span>
              <span className="ml-1 truncate">{exam.establishment?.name || 'N/A'}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="font-medium">Période:</span>
              <span className="ml-1 truncate">{exam.period?.name || 'N/A'}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="font-medium">Type:</span>
              <span className="ml-1 truncate">{exam.type?.name || 'N/A'}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <span className="font-medium">Matière:</span>
              <span className="ml-1 truncate">{exam.subject?.name || 'N/A'}</span>
            </div>
          </div>

          {/* Additional Details */}
          {(exam.duration_minutes || exam.coefficient || exam.total_questions) && (
            <div className="flex flex-wrap gap-2 text-xs">
              {exam.duration_minutes && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {exam.duration_minutes}min
                </span>
              )}
              {exam.coefficient && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                  Coef. {exam.coefficient}
                </span>
              )}
              {exam.total_questions && (
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                  {exam.total_questions} questions
                </span>
              )}
              {exam.total_points && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
                  {exam.total_points} pts
                </span>
              )}
            </div>
          )}

          {/* Corrections Available */}
          {exam.corrections && exam.corrections.length > 0 && (
            <div className="flex items-center text-sm text-green-600">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Correction disponible
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleViewClick}
              className="flex-1"
            >
              Voir
            </Button>
            {!exam.requires_subscription || !showSubscriptionPrompt ? (
              <Button
                size="sm"
                onClick={handleDownloadClick}
                className="flex-1"
                disabled={!onDownload}
              >
                Télécharger
              </Button>
            ) : (
              <Button
                size="sm"
                variant="default"
                onClick={handleDownloadClick}
                className="flex-1 bg-orange-600 hover:bg-orange-700"
                disabled={!onDownload}
              >
                S'abonner
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}