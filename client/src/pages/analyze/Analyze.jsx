import { useState, useEffect } from 'react'
import api from '../../lib/axios'
import { toast } from 'react-toastify'
import AnalysisResult from '../../components/AnalysisResult'

const Analyze = () => {
  const [resumes, setResumes] = useState([])
  const [jobs, setJobs] = useState([])
  const [resumeId, setResumeId] = useState('')
  const [jobId, setJobId] = useState('')
  const [analyzing, setAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    Promise.all([api.get('/resumes'), api.get('/jobs')])
      .then(([r, j]) => {
        setResumes(r.data)
        setJobs(j.data)
      })
      .catch(() => toast.error('Failed to load data'))
  }, [])

  const handleAnalyze = async (e) => {
    e.preventDefault()
    if (!resumeId || !jobId) {
      toast.error('Select a resume and a job')
      return
    }
    setAnalyzing(true)
    setResult(null)
    try {
      const res = await api.post('/analyze', { resumeId, jobId })
      setResult(res.data)
      toast.success('Analysis complete')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Analysis failed')
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analyze Resume</h1>
      <form onSubmit={handleAnalyze} className="bg-white p-6 rounded-lg shadow mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Resume</label>
            <select value={resumeId} onChange={(e) => setResumeId(e.target.value)} className="w-full border rounded p-2">
              <option value="">Select a resume</option>
              {resumes.map(r => <option key={r._id} value={r._id}>{r.filename}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Job</label>
            <select value={jobId} onChange={(e) => setJobId(e.target.value)} className="w-full border rounded p-2">
              <option value="">Select a job</option>
              {jobs.map(j => <option key={j._id} value={j._id}>{j.title} {j.company ? `- ${j.company}` : ''}</option>)}
            </select>
          </div>
        </div>
        <button type="submit" disabled={analyzing} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:opacity-50">
          {analyzing ? 'Analyzing...' : 'Analyze'}
        </button>
      </form>

      <AnalysisResult result={result} />
    </div>
  )
}

export default Analyze
