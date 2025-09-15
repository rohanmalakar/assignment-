import mongoose, { Document, Schema } from 'mongoose';

export interface IAnswer {
  questionId: string;
  questionType: string;
  value: string | string[]; // string for text inputs, string[] for multiple selections
}

export interface ISubmission extends Document {
  questionnaireId: string;
  answers: IAnswer[];
  submittedAt: Date;
  ipAddress?: string;
  userAgent?: string;
}

const AnswerSchema = new Schema<IAnswer>({
  questionId: { 
    type: String, 
    required: true 
  },
  questionType: { 
    type: String, 
    required: true 
  },
  value: { 
    type: Schema.Types.Mixed, 
    required: true 
  }
});

const SubmissionSchema = new Schema<ISubmission>({
  questionnaireId: { 
    type: String, 
    required: true 
  },
  answers: [AnswerSchema],
  submittedAt: { 
    type: Date, 
    default: Date.now 
  },
  ipAddress: { 
    type: String 
  },
  userAgent: { 
    type: String 
  }
});

// Index for efficient querying
SubmissionSchema.index({ questionnaireId: 1, submittedAt: -1 });

export default mongoose.models.Submission || mongoose.model<ISubmission>('Submission', SubmissionSchema);