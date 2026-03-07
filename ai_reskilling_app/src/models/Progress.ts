import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ILessonProgress {
  lessonId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  attempts: number;
  completedAt?: Date;
}

export interface IModuleProgress {
  moduleId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  lessonsCompleted: number;
  totalLessons: number;
  lessonProgress: Map<string, ILessonProgress>;
  startedAt?: Date;
  completedAt?: Date;
}

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  moduleProgress: Map<string, IModuleProgress>;
  badgesEarned: string[];
  totalLessonsCompleted: number;
  totalModulesCompleted: number;
  lastActivityAt: Date;
  updatedAt: Date;
}

const LessonProgressSchema = new Schema<ILessonProgress>(
  {
    lessonId: { type: String, required: true },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started',
    },
    score: { type: Number, min: 0, max: 100 },
    attempts: { type: Number, default: 0 },
    completedAt: { type: Date },
  },
  { _id: false }
);

const ModuleProgressSchema = new Schema<IModuleProgress>(
  {
    moduleId: { type: String, required: true },
    status: {
      type: String,
      enum: ['not_started', 'in_progress', 'completed'],
      default: 'not_started',
    },
    lessonsCompleted: { type: Number, default: 0 },
    totalLessons: { type: Number, default: 0 },
    lessonProgress: { type: Map, of: LessonProgressSchema, default: {} },
    startedAt: { type: Date },
    completedAt: { type: Date },
  },
  { _id: false }
);

const ProgressSchema = new Schema<IProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    moduleProgress: { type: Map, of: ModuleProgressSchema, default: {} },
    badgesEarned: { type: [String], default: [] },
    totalLessonsCompleted: { type: Number, default: 0 },
    totalModulesCompleted: { type: Number, default: 0 },
    lastActivityAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const ProgressModel: Model<IProgress> =
  (mongoose.models.Progress as Model<IProgress>) ??
  mongoose.model<IProgress>('Progress', ProgressSchema);

export default ProgressModel;
