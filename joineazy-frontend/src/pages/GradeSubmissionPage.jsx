import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSubmissionById } from '../services/submissionService';
import { getGradeBySubmission } from '../services/gradeService';
import Navbar from '../components/Navbar/Navbar';
import GradeForm from '../components/Grades/GradeForm';

const GradeSubmissionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [existingGrade, setExistingGrade] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    
    const submissionResponse = await getSubmissionById(id);
    if (submissionResponse.success) {
      setSubmission(submissionResponse.data);
      
      // Check if already graded
      const gradeResponse = await getGradeBySubmission(id);
      if (gradeResponse.success) {
        setExistingGrade(gradeResponse.data);
      }
    } else {
      alert('Submission not found');
      navigate('/submissions');
    }
    
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate(`/submissions/${id}`)}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Submission
          </button>
        </div>

        {/* Submission Preview */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Submission Preview</h2>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-500">Project:</span>
              <p className="font-medium text-gray-800">{submission?.project?.title}</p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Submitted By:</span>
              <p className="font-medium text-gray-800">
                {submission?.group?.name || submission?.student?.name}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Submission URL:</span>
              <a 
                href={submission?.submission_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 break-all block"
              >
                {submission?.submission_url}
              </a>
            </div>
            <div>
              <span className="text-sm text-gray-500">Submitted At:</span>
              <p className="font-medium text-gray-800">
                {new Date(submission?.submitted_at).toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Grade Form */}
        <GradeForm submission={submission} existingGrade={existingGrade} />
      </div>
    </div>
  );
};

export default GradeSubmissionPage;