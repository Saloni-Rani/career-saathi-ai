
import mongoose, { Document, Schema } from 'mongoose';

export interface IRoadmap extends Document {
  userId: mongoose.Types.ObjectId;
  careerTitle: string;
  description: string;
  milestones: {
    title: string;
    description: string;
    duration: string;
    completed: boolean;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const RoadmapSchema = new Schema<IRoadmap>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },

    careerTitle: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    milestones: [
      {
        title: {
          type: String,
          required: true,
        },
        description: {
          type: String,
          required: true,
        },
        duration: {
          type: String,
          required: true,
        },
        completed: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IRoadmap>(
  'Roadmap',
  RoadmapSchema
);
