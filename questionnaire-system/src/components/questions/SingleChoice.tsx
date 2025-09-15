import React from 'react';
import { IOption } from '@/models/Question';

interface SingleChoiceProps {
  questionText: string;
  options: IOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

const SingleChoice: React.FC<SingleChoiceProps> = ({
  questionText,
  options,
  value,
  onChange,
  required,
  error
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium text-gray-900">{questionText}</h3>
        {required && <span className="text-red-500">*</span>}
      </div>
      
      <div className="space-y-3">
        {options.map((option) => (
          <label key={option.id} className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name={`question-${questionText}`}
              value={option.id}
              checked={value === option.id}
              onChange={(e) => onChange(e.target.value)}
              className="h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500"
            />
            <span className="text-gray-700">{option.text}</span>
          </label>
        ))}
      </div>
      
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default SingleChoice;