'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import QuestionBuilder from '@/components/builder/QuestionBuilder';
import QuestionList from '@/components/builder/QuestionList';
import { IQuestion } from '@/models/Question';

interface Questionnaire {
  _id: string;
  title: string;
  description?: string;
}

export default function EditQuestionnairePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestionnaire();
    fetchQuestions();
  }, [params.id]);

  const fetchQuestionnaire = async () => {
    try {
      const response = await fetch(`/api/questionnaires/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setQuestionnaire(data);
      } else {
        router.push('/');
      }
    } catch (error) {
      console.error('Error fetching questionnaire:', error);
      router.push('/');
    }
  };

  const fetchQuestions = async () => {
    try {
      const response = await fetch(`/api/questions?questionnaireId=${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setQuestions(data);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuestionAdd = async (questionData: Partial<IQuestion>) => {
    try {
      const response = await fetch('/api/questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(questionData),
      });

      if (response.ok) {
        const newQuestion = await response.json();
        setQuestions(prev => [...prev, newQuestion]);
      }
    } catch (error) {
      console.error('Error adding question:', error);
    }
  };

  const handleQuestionEdit = (question: IQuestion) => {
    // For now, just log - could implement edit modal
    console.log('Edit question:', question);
  };

  const handleQuestionDelete = async (questionId: string) => {
    if (!confirm('Are you sure you want to delete this question?')) return;

    try {
      const response = await fetch(`/api/questions/${questionId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setQuestions(prev => prev.filter(q => q._id !== questionId));
      }
    } catch (error) {
      console.error('Error deleting question:', error);
    }
  };

  if (loading || !questionnaire) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-2 text-gray-500">Loading questionnaire...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{questionnaire.title}</h1>
              {questionnaire.description && (
                <p className="mt-2 text-gray-600">{questionnaire.description}</p>
              )}
            </div>
            <Link href={`/questionnaire/${questionnaire._id}`}>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Question Builder */}
          <div>
            <QuestionBuilder
              questionnaireId={params.id}
              onQuestionAdd={handleQuestionAdd}
            />
          </div>

          {/* Questions List */}
          <div>
            <QuestionList
              questions={questions}
              onQuestionEdit={handleQuestionEdit}
              onQuestionDelete={handleQuestionDelete}
            />
          </div>
        </div>
      </div>
    </div>
  );
}