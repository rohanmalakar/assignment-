'use client';

import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import QuestionRenderer from '@/components/questions/QuestionRenderer';
import { IQuestion } from '@/models/Question';
import { IAnswer } from '@/models/Submission';

interface QuestionnaireFormProps {
  questionnaire: {
    _id: string;
    title: string;
    description?: string;
  };
  questions: IQuestion[];
  onSubmit: (answers: IAnswer[]) => void;
  isSubmitting?: boolean;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({
  questionnaire,
  questions,
  onSubmit,
  isSubmitting = false
}) => {
  const [answers, setAnswers] = useState<{ [questionId: string]: string | string[] }>({});
  const [errors, setErrors] = useState<{ [questionId: string]: string }>({});

  const handleAnswerChange = (questionId: string, value: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
    // Clear error when user starts typing/selecting
    if (errors[questionId]) {
      setErrors(prev => ({ ...prev, [questionId]: '' }));
    }
  };

  const validateAnswers = (): boolean => {
    const newErrors: { [questionId: string]: string } = {};
    
    questions.forEach(question => {
      if (question.required) {
        const answer = answers[question._id];
        if (!answer || (Array.isArray(answer) && answer.length === 0) || 
            (typeof answer === 'string' && answer.trim() === '')) {
          newErrors[question._id] = 'This question is required';
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateAnswers()) {
      return;
    }

    const submissionAnswers: IAnswer[] = questions.map(question => ({
      questionId: question._id,
      questionType: question.questionType,
      value: answers[question._id] || (question.questionType === 'multiple-selection' ? [] : '')
    }));

    onSubmit(submissionAnswers);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm border">
      {/* Header */}
      <div className="bg-green-50 px-6 py-8 rounded-t-lg border-b">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{questionnaire.title}</h1>
        {questionnaire.description && (
          <p className="text-gray-600">{questionnaire.description}</p>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6">
        <div className="space-y-8">
          {questions.map((question, index) => (
            <div key={question._id} className="border-b border-gray-100 pb-8 last:border-b-0">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <QuestionRenderer
                    question={question}
                    value={answers[question._id] || (question.questionType === 'multiple-selection' ? [] : '')}
                    onChange={(value) => handleAnswerChange(question._id, value)}
                    error={errors[question._id]}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {questions.length > 0 && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex justify-end">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="px-8"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Responses'}
              </Button>
            </div>
          </div>
        )}

        {questions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No questions available</h3>
            <p className="text-gray-500">This questionnaire doesn't have any questions yet.</p>
          </div>
        )}
      </form>
    </div>
  );
};

export default QuestionnaireForm;