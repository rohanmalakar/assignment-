import React from 'react';
import Input from '@/components/ui/Input';

interface SingleLineTextProps {
  questionText: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  placeholder?: string;
}

const SingleLineText: React.FC<SingleLineTextProps> = ({
  questionText,
  value,
  onChange,
  required,
  error,
  placeholder
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium text-gray-900">{questionText}</h3>
        {required && <span className="text-red-500">*</span>}
      </div>
      
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Type your answer here..."}
        error={error}
        className="max-w-md"
      />
    </div>
  );
};

export default SingleLineText;