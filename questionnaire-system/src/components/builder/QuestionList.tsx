'use client';

import React from 'react';
import { Trash2, Edit, GripVertical } from 'lucide-react';
import Button from '@/components/ui/Button';
import { IQuestion } from '@/models/Question';

interface QuestionListProps {
  questions: IQuestion[];
  onQuestionEdit: (question: IQuestion) => void;
  onQuestionDelete: (questionId: string) => void;
}

const QuestionList: React.FC<QuestionListProps> = ({
  questions,
  onQuestionEdit,
  onQuestionDelete
}) => {
  const getQuestionTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      'single-line-text': 'Single Line Text',
      'paragraph-text': 'Paragraph Text',
      'single-choice': 'Single Choice',
      'multiple-selection': 'Multiple Selection',
      'select-one': 'Select One'
    };
    return labels[type] || type;
  };

  const getQuestionTypeIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      'single-line-text': '📝',
      'paragraph-text': '📄',
      'single-choice': '⭕',
      'multiple-selection': '☑️',
      'select-one': '📋'
    };
    return icons[type] || '❓';
  };

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-6xl mb-4">📋</div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No questions yet</h3>
        <p className="text-gray-500">Add your first question to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Questions ({questions.length})</h3>
      
      {questions.map((question, index) => (
        <div
          key={question._id}
          className="bg-white rounded-lg shadow-sm border p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start space-x-3">
            <GripVertical className="w-5 h-5 text-gray-400 mt-1 cursor-move" />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-lg">{getQuestionTypeIcon(question.questionType)}</span>
                <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  {getQuestionTypeLabel(question.questionType)}
                </span>
                {question.required && (
                  <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded">
                    Required
                  </span>
                )}
                <span className="text-xs text-gray-500">Q{index + 1}</span>
              </div>
              
              <h4 className="text-base font-medium text-gray-900 mb-2">
                {question.questionText}
              </h4>
              
              {question.options && question.options.length > 0 && (
                <div className="text-sm text-gray-600">
                  <span className="font-medium">Options: </span>
                  {question.options.map((option, idx) => (
                    <span key={option.id}>
                      {option.text}
                      {idx < question.options!.length - 1 && ', '}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onQuestionEdit(question)}
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onQuestionDelete(question._id)}
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuestionList;