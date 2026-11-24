import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/axios";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [stats, setStats] = useState({ resumes: 0, jobs: 0, analyses: 0 });
  const [recentAnalyses, setRecentAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resumesRes, jobsRes, analysesRes] = await Promise.all([
          api.get("/resumes"),
          api.get("/jobs"),
          api.get("/analyze"),
        ]);
        setStats({
          resumes: resumesRes.data.length,
          jobs: jobsRes.data.length,
          analyses: analysesRes.data.length,
        });
        setRecentAnalyses(analysesRes.data);
      } catch (err) {
        toast.error("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Resumes</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.resumes}</p>
          <Link
            to="/upload-resume"
            className="text-sm text-blue-600 hover:underline mt-2 inline-block"
          >
            Upload new
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Jobs</h3>
          <p className="text-3xl font-bold text-green-600">{stats.jobs}</p>
          <Link
            to="/jobs"
            className="text-sm text-green-600 hover:underline mt-2 inline-block"
          >
            Manage jobs
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Analyses</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.analyses}</p>
          <Link
            to="/analyze"
            className="text-sm text-purple-600 hover:underline mt-2 inline-block"
          >
            Run analysis
          </Link>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            Recent Analyses{" "}
            {recentAnalyses.length > 0 && `(${recentAnalyses.length})`}
          </h2>
          {recentAnalyses.length > 0 && (
            <Link
              to="/analyze"
              className="text-sm text-purple-600 hover:underline"
            >
              Run New Analysis
            </Link>
          )}
        </div>
        {loading ? (
          <p className="text-gray-600">Loading...</p>
        ) : recentAnalyses.length === 0 ? (
          <p className="text-gray-600">
            No analyses yet.{" "}
            <Link to="/analyze" className="text-blue-600 hover:underline">
              Run your first analysis
            </Link>
          </p>
        ) : (
          <div className="space-y-4">
            {recentAnalyses.map((analysis) => (
              <Link
                key={analysis._id}
                to={`/analysis/${analysis._id}`}
                className="block border rounded-lg p-4 hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <p className="font-medium text-gray-900">
                        {analysis.resume?.filename || "Resume"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <svg
                        className="w-4 h-4 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-sm text-gray-600">
                        {analysis.job?.title || "Job"}
                        {analysis.job?.company
                          ? ` • ${analysis.job.company}`
                          : ""}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 ml-6">
                      {new Date(analysis.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <div
                      className={`text-2xl font-bold mb-1 ${
                        analysis.score >= 80
                          ? "text-green-600"
                          : analysis.score >= 60
                            ? "text-yellow-600"
                            : "text-red-600"
                      }`}
                    >
                      {analysis.score}%
                    </div>
                    <p className="text-xs text-blue-600">View full details →</p>
                  </div>
                </div>

              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
