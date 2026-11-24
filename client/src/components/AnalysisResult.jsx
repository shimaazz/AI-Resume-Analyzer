const scoreColor = (score) => {
  if (score >= 80) return 'text-green-600'
  if (score >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

const AnalysisResult = ({ result }) => {
  if (!result) return null

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow text-center">
        <p className="text-sm text-gray-600 mb-2">Match Score</p>
        <p className={`text-5xl font-bold ${scoreColor(result.score)}`}>{result.score}%</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-green-700 mb-3">Matched Skills</h3>
          {(result.matchedSkills || []).length === 0 ? (
            <p className="text-sm text-gray-500">No matched skills found.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {result.matchedSkills.map((s, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">{s}</span>
              ))}
            </div>
          )}
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-red-700 mb-3">Missing Skills</h3>
          {(result.missingSkills || []).length === 0 ? (
            <p className="text-sm text-gray-500">No missing skills found.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {result.missingSkills.map((s, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-sm px-3 py-1 rounded-full">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold mb-3">Suggestions</h3>
        {(result.suggestions || []).length === 0 ? (
          <p className="text-sm text-gray-500">No suggestions available.</p>
        ) : (
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        )}
      </div>

      {result.summary && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-3">AI Summary</h3>
          <p className="text-gray-700 whitespace-pre-line">{result.summary}</p>
        </div>
      )}
    </div>
  )
}

export default AnalysisResult
