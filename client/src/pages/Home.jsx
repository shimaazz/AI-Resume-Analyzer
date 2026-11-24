import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Home = () => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="text-center py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">AI Resume Analyzer</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">Parse your resume, match it against job descriptions, and get actionable insights to land more interviews.</p>
      {isAuthenticated ? (
        <Link to="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Go to Dashboard</Link>
      ) : (
        <div className="space-x-4">
          <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">Login</Link>
          <Link to="/register" className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-300">Register</Link>
        </div>
      )}
    </div>
  )
}

export default Home
