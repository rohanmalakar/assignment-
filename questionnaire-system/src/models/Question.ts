import mongoose, { Document, Schema } from 'mongoose';

export interface IOption {
  id: string;
  text: string;
}

export interface IQuestion extends Document {
  questionText: string;
  questionType: 'multiple-selection' | 'single-choice' | 'single-line-text' | 'paragraph-text' | 'select-one';
  options?: IOption[];
  required: boolean;
  order: number;
  questionnaireId: string;
  createdAt: Date;
  updatedAt: Date;
}

const OptionSchema = new Schema<IOption>({
  id: { type: String, required: true },
  text: { type: String, required: true }
});

const QuestionSchema = new Schema<IQuestion>({
  questionText: { 
    type: String, 
    required: true,
    trim: true 
  },
  questionType: { 
    type: String, 
    required: true,
    enum: ['multiple-selection', 'single-choice', 'single-line-text', 'paragraph-text', 'select-one']
  },
  options: [OptionSchema],
  required: { 
    type: Boolean, 
    default: false 
  },
  order: { 
    type: Number, 
    required: true 
  },
  questionnaireId: { 
    type: String, 
    required: true 
  }
}, {
  timestamps: true
});

// Index for efficient querying
QuestionSchema.index({ questionnaireId: 1, order: 1 });

export default mongoose.models.Question || mongoose.model<IQuestion>('Question', QuestionSchema);