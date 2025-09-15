'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import QuestionnaireForm from '@/components/questionnaire/QuestionnaireForm';
import { IQuestion } from '@/models/Question';
import { IAnswer } from '@/models/Submission';

interface Questionnaire {
  _id: string;
  title: string;
  description?: string;
}

export default function QuestionnairePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [questionnaire, setQuestionnaire] = useState<Questionnaire | null>(null);
  const [questions, setQuestions] = useState<IQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = async (answers: IAnswer[]) => {
    setSubmitting(true);
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          questionnaireId: params.id,
          answers
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        console.error('Failed to submit responses');
      }
    } catch (error) {
      console.error('Error submitting responses:', error);
    } finally {
      setSubmitting(false);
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

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-16">
            <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
            <h1 className="mt-4 text-3xl font-bold text-gray-900">Thank You!</h1>
            <p className="mt-2 text-lg text-gray-600">
              Your responses have been submitted successfully.
            </p>
            <div className="mt-8">
              <Link href="/" className="text-green-600 hover:text-green-700">
                ← Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-flex items-center text-green-600 hover:text-green-700 mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>

        <QuestionnaireForm
          questionnaire={questionnaire}
          questions={questions}
          onSubmit={handleSubmit}
          isSubmitting={submitting}
        />
      </div>
    </div>
  );
}