import { useState, useEffect, useRef } from 'react'
import api from '../../lib/axios'
import { toast } from 'react-toastify'

const UploadResume = () => {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [resumes, setResumes] = useState([])
  const inputRef = useRef()

  const fetchResumes = async () => {
    try {
      const res = await api.get('/resumes')
      setResumes(res.data)
    } catch (err) {
      toast.error('Failed to load resumes')
    }
  }

  useEffect(() => { fetchResumes() }, [])

  const handleFileChange = (e) => {
    const selected = e.target.files[0]
    if (selected && selected.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed')
      return
    }
    setFile(selected)
  }

  const handleUpload = async (e) => {
    e.preventDefault()
    if (!file) {
      toast.error('Please select a PDF file')
      return
    }
    const formData = new FormData()
    formData.append('resume', file)
    setUploading(true)
    try {
      await api.post('/resumes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Resume uploaded successfully')
      setFile(null)
      if (inputRef.current) inputRef.current.value = ''
      fetchResumes()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this resume?')) return
    try {
      await api.delete(`/resumes/${id}`)
      toast.success('Resume deleted')
      fetchResumes()
    } catch (err) {
      toast.error('Delete failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Upload Resume</h1>
      <form onSubmit={handleUpload} className="bg-white p-6 rounded-lg shadow mb-8">
        <input ref={inputRef} type="file" accept="application/pdf" onChange={handleFileChange} className="mb-4 block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
        <button type="submit" disabled={uploading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </form>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold mb-4">Your Resumes</h2>
        {resumes.length === 0 ? (
          <p className="text-gray-600">No resumes uploaded yet.</p>
        ) : (
          <div className="space-y-3">
            {resumes.map(r => (
              <div key={r._id} className="flex justify-between items-center border-b pb-2 last:border-b-0">
                <div>
                  <p className="font-medium">{r.filename}</p>
                  <p className="text-sm text-gray-600">{r.skills?.length || 0} skills extracted</p>
                </div>
                <button onClick={() => handleDelete(r._id)} className="text-red-600 hover:text-red-700 text-sm">Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadResume
