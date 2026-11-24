import { useState, useEffect } from 'react'
import api from '../../lib/axios'
import { toast } from 'react-toastify'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState({ title: '', company: '', description: '' })
  const [editingId, setEditingId] = useState(null)

  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs')
      setJobs(res.data)
    } catch (err) {
      toast.error('Failed to load jobs')
    }
  }

  useEffect(() => { fetchJobs() }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await api.put(`/jobs/${editingId}`, form)
        toast.success('Job updated')
      } else {
        await api.post('/jobs', form)
        toast.success('Job added')
      }
      setForm({ title: '', company: '', description: '' })
      setEditingId(null)
      fetchJobs()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed')
    }
  }

  const handleEdit = (job) => {
    setForm({ title: job.title, company: job.company, description: job.description })
    setEditingId(job._id)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job?')) return
    try {
      await api.delete(`/jobs/${id}`)
      toast.success('Job deleted')
      fetchJobs()
    } catch (err) {
      toast.error('Delete failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Job Descriptions</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} className="border rounded p-2" required />
          <input name="company" placeholder="Company" value={form.company} onChange={handleChange} className="border rounded p-2" />
        </div>
        <textarea name="description" placeholder="Paste the full job description here..." value={form.description} onChange={handleChange} rows={6} className="w-full border rounded p-2" required />
        <div className="space-x-2">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            {editingId ? 'Update Job' : 'Add Job'}
          </button>
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); setForm({ title: '', company: '', description: '' }) }} className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">Cancel</button>
          )}
        </div>
      </form>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Saved Jobs</h2>
        {jobs.length === 0 ? (
          <p className="text-gray-600">No jobs saved yet.</p>
        ) : (
          <div className="space-y-3">
            {jobs.map(job => (
              <div key={job._id} className="flex justify-between items-start border-b pb-3 last:border-b-0">
                <div>
                  <p className="font-medium">{job.title}</p>
                  <p className="text-sm text-gray-600">{job.company}</p>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{job.description.slice(0, 120)}...</p>
                </div>
                <div className="space-x-3 whitespace-nowrap">
                  <button onClick={() => handleEdit(job)} className="text-blue-600 hover:text-blue-700 text-sm">Edit</button>
                  <button onClick={() => handleDelete(job._id)} className="text-red-600 hover:text-red-700 text-sm">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Jobs
