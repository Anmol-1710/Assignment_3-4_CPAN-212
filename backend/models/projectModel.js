import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    researchField: {
      type: String,
      required: true,
      trim: true
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        ret.projectId = ret._id.toString();
        ret.creationDate = ret.createdAt;
        delete ret._id;
        delete ret.__v;
        return ret;
      }
    }
  }
);

export const Project = mongoose.model('Project', projectSchema);
