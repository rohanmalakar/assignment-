import React from 'react';
import Select from '@/components/ui/Select';
import { IOption } from '@/models/Question';

interface SelectOneProps {
  questionText: string;
  options: IOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
}

const SelectOne: React.FC<SelectOneProps> = ({
  questionText,
  options,
  value,
  onChange,
  required,
  error
}) => {
  const selectOptions = [
    { value: '', label: 'Select an option...' },
    ...options.map(option => ({ value: option.id, label: option.text }))
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium text-gray-900">{questionText}</h3>
        {required && <span className="text-red-500">*</span>}
      </div>
      
      <Select
        options={selectOptions}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        className="max-w-md"
      />
    </div>
  );
};

export default SelectOne;