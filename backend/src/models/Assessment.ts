
import mongoose, { Document, Schema } from 'mongoose';

export interface IAssessment extends Document {
  userId: mongoose.Types.ObjectId;
  assessmentType: 'quick' | 'detailed';
  totalQuestions: number;
  answers: {
    question: string;
    category: string;
    answer: string;
  }[];
  completedAt: Date;
}

const AssessmentSchema = new Schema<IAssessment>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    assessmentType: {
      type: String,
      enum: ['quick', 'detailed'],
      required: true,
    },

    totalQuestions: {
      type: Number,
      required: true,
    },

    answers: [
      {
        question: { type: String, required: true },
        category: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IAssessment>(
  'Assessment',
  AssessmentSchema
);
