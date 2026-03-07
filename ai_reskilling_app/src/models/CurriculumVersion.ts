import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICurriculumVersion extends Document {
  version: string;
  content: string;       // raw markdown string
  filename: string;
  isActive: boolean;
  uploadedBy: mongoose.Types.ObjectId;
  uploadedAt: Date;
  sizeBytes: number;
  checksum: string;      // md5 of content for dedup
}

const CurriculumVersionSchema = new Schema<ICurriculumVersion>(
  {
    version: { type: String, required: true },
    content: { type: String, required: true },
    filename: { type: String, required: true },
    isActive: { type: Boolean, default: false },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    uploadedAt: { type: Date, default: Date.now },
    sizeBytes: { type: Number, required: true },
    checksum: { type: String, required: true },
  },
  { timestamps: true }
);

// Only one version can be active at a time — enforced at the application layer
CurriculumVersionSchema.index({ isActive: 1 });
CurriculumVersionSchema.index({ checksum: 1 }, { unique: true });

const CurriculumVersionModel: Model<ICurriculumVersion> =
  (mongoose.models.CurriculumVersion as Model<ICurriculumVersion>) ??
  mongoose.model<ICurriculumVersion>('CurriculumVersion', CurriculumVersionSchema);

export default CurriculumVersionModel;
