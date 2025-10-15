import { useEffect, useState } from 'react';
import { getMySubmissions } from '../services/submissionService';
import Navbar from '../components/Navbar/Navbar';
import GradeCard from '../components/Grades/GradeCard';

const ResultsPage = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const response = await getMySubmissions();
    if (response.success) {
      // Only show graded submissions
      const gradedSubmissions = response.data.filter(s => s.status === 'graded' && s.grade);
      setSubmissions(gradedSubmissions);
    }
    setLoading(false);
  };

  const calculateAverage = () => {
    if (submissions.length === 0) return 0;
    const total = submissions.reduce((sum, s) => sum + (s.grade?.score || 0), 0);
    return (total / submissions.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Results</h1>

        {/* Stats Card */}
        {submissions.length > 0 && (
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow p-8 mb-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-blue-100 text-sm font-medium mb-2">Total Graded</p>
                <p className="text-5xl font-bold">{submissions.length}</p>
              </div>
              <div className="text-center border-l border-blue-400">
                <p className="text-blue-100 text-sm font-medium mb-2">Average Score</p>
                <p className="text-5xl font-bold">{calculateAverage()}</p>
              </div>
              <div className="text-center border-l border-blue-400">
                <p className="text-blue-100 text-sm font-medium mb-2">Highest Score</p>
                <p className="text-5xl font-bold">
                  {Math.max(...submissions.map(s => s.grade?.score || 0))}
                </p>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading results...</p>
          </div>
        ) : submissions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg className="w-20 h-20 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mt-4">No Graded Results Yet</h3>
            <p className="text-gray-500 mt-2">
              Your graded project results will appear here once professors review your submissions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {submissions.map((submission) => (
              <GradeCard 
                key={submission.id} 
                grade={submission.grade} 
                submission={submission}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;