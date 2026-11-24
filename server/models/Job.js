import mongoose from 'mongoose'

const jobSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    company: { type: String, default: '', trim: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
)

const Job = mongoose.model('Job', jobSchema)
export default Job
