import React from 'react';
import Textarea from '@/components/ui/Textarea';

interface ParagraphTextProps {
  questionText: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  error?: string;
  placeholder?: string;
}

const ParagraphText: React.FC<ParagraphTextProps> = ({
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
      
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Describe your answer in detail..."}
        error={error}
        rows={4}
        className="max-w-2xl"
      />
    </div>
  );
};

export default ParagraphText;