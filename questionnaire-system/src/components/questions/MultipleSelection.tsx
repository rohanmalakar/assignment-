import React from 'react';
import { IOption } from '@/models/Question';

interface MultipleSelectionProps {
  questionText: string;
  options: IOption[];
  value: string[];
  onChange: (value: string[]) => void;
  required?: boolean;
  error?: string;
}

const MultipleSelection: React.FC<MultipleSelectionProps> = ({
  questionText,
  options,
  value = [],
  onChange,
  required,
  error
}) => {
  const handleCheckboxChange = (optionId: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionId]);
    } else {
      onChange(value.filter(id => id !== optionId));
    }
  };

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
              type="checkbox"
              checked={value.includes(option.id)}
              onChange={(e) => handleCheckboxChange(option.id, e.target.checked)}
              className="h-4 w-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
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

export default MultipleSelection;