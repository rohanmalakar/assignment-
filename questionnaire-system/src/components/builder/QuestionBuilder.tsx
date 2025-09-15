'use client';

import React, { useState } from 'react';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import Select from '@/components/ui/Select';
import { IQuestion, IOption } from '@/models/Question';

interface QuestionBuilderProps {
  questionnaireId: string;
  onQuestionAdd: (question: Partial<IQuestion>) => void;
}

const questionTypeOptions = [
  { value: 'single-line-text', label: 'Single Line Text' },
  { value: 'paragraph-text', label: 'Paragraph Text' },
  { value: 'single-choice', label: 'Single Choice' },
  { value: 'multiple-selection', label: 'Multiple Selection' },
  { value: 'select-one', label: 'Select One' }
];

const QuestionBuilder: React.FC<QuestionBuilderProps> = ({
  questionnaireId,
  onQuestionAdd
}) => {
  const [questionText, setQuestionText] = useState('');
  const [questionType, setQuestionType] = useState<string>('single-line-text');
  const [required, setRequired] = useState(false);
  const [options, setOptions] = useState<IOption[]>([]);

  const needsOptions = ['single-choice', 'multiple-selection', 'select-one'].includes(questionType);

  const handleAddOption = () => {
    const newOption: IOption = {
      id: Date.now().toString(),
      text: ''
    };
    setOptions([...options, newOption]);
  };

  const handleOptionChange = (index: number, text: string) => {
    const updatedOptions = options.map((option, i) => 
      i === index ? { ...option, text } : option
    );
    setOptions(updatedOptions);
  };

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!questionText.trim()) return;
    
    if (needsOptions && options.length === 0) return;

    const question: Partial<IQuestion> = {
      questionText: questionText.trim(),
      questionType: questionType as any,
      required,
      questionnaireId,
      options: needsOptions ? options.filter(opt => opt.text.trim()) : []
    };

    onQuestionAdd(question);

    // Reset form
    setQuestionText('');
    setQuestionType('single-line-text');
    setRequired(false);
    setOptions([]);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Add New Question</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Question Text"
          value={questionText}
          onChange={(e) => setQuestionText(e.target.value)}
          placeholder="Enter your question..."
          required
        />

        <Select
          label="Question Type"
          options={questionTypeOptions}
          value={questionType}
          onChange={(e) => setQuestionType(e.target.value)}
          required
        />

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="required"
            checked={required}
            onChange={(e) => setRequired(e.target.checked)}
            className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
          />
          <label htmlFor="required" className="text-sm font-medium text-gray-700">
            Required question
          </label>
        </div>

        {needsOptions && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-gray-700">
                Options
              </label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddOption}
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Option
              </Button>
            </div>

            {options.map((option, index) => (
              <div key={option.id} className="flex items-center space-x-2">
                <GripVertical className="w-4 h-4 text-gray-400" />
                <Input
                  value={option.text}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveOption(index)}
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            ))}

            {options.length === 0 && (
              <p className="text-sm text-gray-500 italic">
                Click "Add Option" to create choices for this question
              </p>
            )}
          </div>
        )}

        <div className="flex justify-end">
          <Button type="submit">
            Add Question
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuestionBuilder;