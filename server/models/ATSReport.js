import mongoose from 'mongoose';

const analysisDetailSchema = new mongoose.Schema({
  impact: { type: [String], default: [] },
  formatting: { type: [String], default: [] },
  keywords: { type: [String], default: [] },
  strengths: { type: [String], default: [] }
}, { _id: false });

const atsReportSchema = new mongoose.Schema(
  {
    resumeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Resume',
      required: true
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },
    targetRole: {
      type: String,
      required: true
    },
    analysis: {
      type: analysisDetailSchema,
      default: () => ({})
    }
  },
  {
    timestamps: true
  }
);

const ATSReport = mongoose.model('ATSReport', atsReportSchema);
export default ATSReport;
