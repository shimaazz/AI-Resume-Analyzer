import Job from '../models/Job.js'

export const createJob = async (req, res) => {
  try {
    const { title, company, description } = req.body
    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' })
    }
    const job = await Job.create({ user: req.user._id, title, company, description })
    res.status(201).json(job)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(jobs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id })
    if (!job) return res.status(404).json({ message: 'Job not found' })
    res.json(job)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id })
    if (!job) return res.status(404).json({ message: 'Job not found' })
    job.title = req.body.title ?? job.title
    job.company = req.body.company ?? job.company
    job.description = req.body.description ?? job.description
    await job.save()
    res.json(job)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, user: req.user._id })
    if (!job) return res.status(404).json({ message: 'Job not found' })
    await job.deleteOne()
    res.json({ message: 'Job deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
