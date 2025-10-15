import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getSubmissionById, deleteSubmission } from '../services/submissionService';
import { getGradeBySubmission } from '../services/gradeService';
import { getGroupMembers } from '../services/groupService';
import { isProfessor, getCurrentUser } from '../utils/auth';
import Navbar from '../components/Navbar/Navbar';

const SubmissionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [submission, setSubmission] = useState(null);
  const [grade, setGrade] = useState(null);
  const [groupMembers, setGroupMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    
    const submissionResponse = await getSubmissionById(id);
    if (submissionResponse.success) {
      setSubmission(submissionResponse.data);
      
      // Fetch grade if exists
      const gradeResponse = await getGradeBySubmission(id);
      if (gradeResponse.success) {
        setGrade(gradeResponse.data);
      }
      
      // Fetch group members if group submission
      if (submissionResponse.data.group_id) {
        const membersResponse = await getGroupMembers(submissionResponse.data.group_id);
        if (membersResponse.success) {
          setGroupMembers(membersResponse.data);
        }
      }
    } else {
      alert('Submission not found');
      navigate('/submissions');
    }
    
    setLoading(false);
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return;

    const response = await deleteSubmission(id);
    if (response.success) {
      alert('Submission deleted successfully!');
      navigate('/submissions');
    } else {
      alert(response.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading submission...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!submission) return null;

  const canEdit = !isProfessor() && submission.status !== 'graded' && 
    new Date(submission.project?.deadline) > new Date();
  const canDelete = !isProfessor() && submission.status === 'pending';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => navigate('/submissions')}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Submissions
          </button>
        </div>

        {/* Submission Details */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-800">
                {submission.project?.title}
              </h1>
              <p className="text-gray-600 mt-1">Submission Details</p>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
              submission.status === 'graded' 
                ? 'bg-green-100 text-green-800'
                : submission.status === 'reviewed'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {submission.status}
            </span>
          </div>

          <div className="space-y-4">
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium text-gray-800 mb-2">Submission URL</h3>
              <a 
                href={submission.submission_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 break-all"
              >
                {submission.submission_url}
              </a>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium text-gray-800 mb-2">Submission Info</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Submitted At:</span>
                  <p className="font-medium">{new Date(submission.submitted_at).toLocaleString()}</p>
                </div>
                <div>
                  <span className="text-gray-500">Status:</span>
                  <p className="font-medium capitalize">{submission.status}</p>
                </div>
              </div>
            </div>

            {submission.group && (
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-gray-800 mb-3">Group: {submission.group.name}</h3>
                {groupMembers.length > 0 && (
                  <div className="space-y-2">
                    {groupMembers.map((member) => (
                      <div key={member.id} className="flex items-center text-sm">
                        <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <span className="text-gray-700">{member.student.name}</span>
                        <span className="text-gray-500 ml-2">({member.student.email})</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {submission.student && (
              <div className="border-t border-gray-200 pt-4">
                <h3 className="font-medium text-gray-800 mb-2">Submitted By</h3>
                <p className="text-gray-700">{submission.student.name}</p>
                <p className="text-gray-500 text-sm">{submission.student.email}</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            {isProfessor() && !grade && (
              <Link
                to={`/submissions/${submission.id}/grade`}
                className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition duration-150"
              >
                Grade Submission
              </Link>
            )}
            {canEdit && (
              <Link
                to={`/projects/${submission.project_id}/submit`}
                className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition duration-150"
              >
                Edit Submission
              </Link>
            )}
            {canDelete && (
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition duration-150"
              >
                Delete Submission
              </button>
            )}
          </div>
        </div>

        {/* Grade Section */}
        {grade && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Grade</h2>
              {isProfessor() && (
                <Link
                  to={`/submissions/${submission.id}/grade`}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Edit Grade
                </Link>
              )}
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 mb-4">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">Score</p>
                <p className="text-5xl font-bold text-blue-600">{grade.score}</p>
                <p className="text-gray-500 text-sm mt-2">out of 100</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-medium text-gray-800 mb-3">Feedback</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{grade.feedback}</p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 text-sm text-gray-500">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Graded by: {grade.professor?.name}
              </div>
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(grade.graded_at).toLocaleDateString()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionDetailsPage;