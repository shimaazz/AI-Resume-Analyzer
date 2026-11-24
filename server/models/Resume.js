import mongoose from 'mongoose'

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    filename: { type: String, required: true },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    text: { type: String, default: '' },
    skills: { type: [String], default: [] },
  },
  { timestamps: true }
)

const Resume = mongoose.model('Resume', resumeSchema)
export default Resume
