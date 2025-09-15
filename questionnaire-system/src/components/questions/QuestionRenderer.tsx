import React from 'react';
import { IQuestion } from '@/models/Question';
import MultipleSelection from './MultipleSelection';
import SingleChoice from './SingleChoice';
import SingleLineText from './SingleLineText';
import ParagraphText from './ParagraphText';
import SelectOne from './SelectOne';

interface QuestionRendererProps {
  question: IQuestion;
  value: string | string[];
  onChange: (value: string | string[]) => void;
  error?: string;
}

const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  value,
  onChange,
  error
}) => {
  const commonProps = {
    questionText: question.questionText,
    required: question.required,
    error
  };

  switch (question.questionType) {
    case 'multiple-selection':
      return (
        <MultipleSelection
          {...commonProps}
          options={question.options || []}
          value={Array.isArray(value) ? value : []}
          onChange={onChange as (value: string[]) => void}
        />
      );

    case 'single-choice':
      return (
        <SingleChoice
          {...commonProps}
          options={question.options || []}
          value={typeof value === 'string' ? value : ''}
          onChange={onChange as (value: string) => void}
        />
      );

    case 'single-line-text':
      return (
        <SingleLineText
          {...commonProps}
          value={typeof value === 'string' ? value : ''}
          onChange={onChange as (value: string) => void}
        />
      );

    case 'paragraph-text':
      return (
        <ParagraphText
          {...commonProps}
          value={typeof value === 'string' ? value : ''}
          onChange={onChange as (value: string) => void}
        />
      );

    case 'select-one':
      return (
        <SelectOne
          {...commonProps}
          options={question.options || []}
          value={typeof value === 'string' ? value : ''}
          onChange={onChange as (value: string) => void}
        />
      );

    default:
      return <div>Unknown question type: {question.questionType}</div>;
  }
};

export default QuestionRenderer;