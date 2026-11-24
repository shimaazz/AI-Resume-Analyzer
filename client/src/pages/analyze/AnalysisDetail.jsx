import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../lib/axios'
import { toast } from 'react-toastify'
import AnalysisResult from '../../components/AnalysisResult'

const AnalysisDetail = () => {
  const { id } = useParams()
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await api.get(`/analyze/${id}`)
        setAnalysis(res.data)
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to load analysis')
      } finally {
        setLoading(false)
      }
    }
    fetchAnalysis()
  }, [id])

  const scoreColor = (score) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading analysis...</div>
  }

  if (!analysis) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600 mb-4">Analysis not found.</p>
        <Link to="/dashboard" className="text-blue-600 hover:underline">Back to dashboard</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <Link to="/dashboard" className="text-sm text-blue-600 hover:underline">&larr; Back to dashboard</Link>
          <Link to="/analyze" className="text-sm bg-purple-600 text-white px-3 py-1.5 rounded hover:bg-purple-700">Run New Analysis</Link>
        </div>
        <h1 className="text-2xl font-bold mb-4">Analysis Details</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Resume
            </h3>
            <p className="text-gray-900 font-medium">{analysis.resume?.filename || 'Resume'}</p>
            {analysis.resume?.skills && analysis.resume.skills.length > 0 && (
              <p className="text-xs text-gray-500 mt-1">{analysis.resume.skills.length} skills extracted</p>
            )}
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Job
            </h3>
            <p className="text-gray-900 font-medium">{analysis.job?.title || 'Job'}</p>
            {analysis.job?.company && <p className="text-sm text-gray-600">{analysis.job.company}</p>}
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Analyzed on</p>
            <p className="font-medium text-gray-900">{new Date(analysis.createdAt).toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Overall Match</p>
            <p className={`text-2xl font-bold ${scoreColor(analysis.score)}`}>{analysis.score}%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <AnalysisResult result={analysis} />
        </div>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Match Score</span>
                <span className={`font-bold ${scoreColor(analysis.score)}`}>{analysis.score}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Matched Skills</span>
                <span className="font-medium text-green-600">{(analysis.matchedSkills || []).length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Missing Skills</span>
                <span className="font-medium text-red-600">{(analysis.missingSkills || []).length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Suggestions</span>
                <span className="font-medium text-blue-600">{(analysis.suggestions || []).length}</span>
              </div>
            </div>
          </div>

          {analysis.resume?.skills && analysis.resume.skills.length > 0 && (
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
                Resume Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {analysis.resume.skills.map((skill, i) => (
                  <span key={i} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Matched Skills ({(analysis.matchedSkills || []).length})
          </h3>
          {(analysis.matchedSkills || []).length === 0 ? (
            <p className="text-gray-500 text-sm">No matched skills identified.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {analysis.matchedSkills.map((skill, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-sm px-3 py-1.5 rounded-lg font-medium">
                  ✓ {skill}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Missing Skills ({(analysis.missingSkills || []).length})
          </h3>
          {(analysis.missingSkills || []).length === 0 ? (
            <p className="text-gray-500 text-sm">Great! No critical missing skills identified.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {analysis.missingSkills.map((skill, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-sm px-3 py-1.5 rounded-lg font-medium">
                  ✗ {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {(analysis.suggestions || []).length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow mt-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Improvement Suggestions
          </h3>
          <div className="space-y-3">
            {analysis.suggestions.map((suggestion, i) => (
              <div key={i} className="flex gap-3 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                <span className="flex-shrink-0 w-6 h-6 bg-yellow-400 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </span>
                <p className="text-gray-800 text-sm leading-relaxed">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.summary && (
        <div className="bg-white p-6 rounded-lg shadow mt-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            AI Analysis Summary
          </h3>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-gray-800 whitespace-pre-line leading-relaxed">{analysis.summary}</p>
          </div>
        </div>
      )}

      {analysis.job?.description && (
        <div className="bg-white p-6 rounded-lg shadow mt-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Target Job Description
          </h3>
          <div className="bg-gray-50 p-4 rounded border max-h-96 overflow-y-auto">
            <p className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">{analysis.job.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalysisDetail
