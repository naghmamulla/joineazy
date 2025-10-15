import { Link } from 'react-router-dom';
import { isProfessor } from '../../utils/auth';

const SubmissionCard = ({ submission }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'graded':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition duration-150">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">
            {submission.project?.title || 'Project'}
          </h3>
          {submission.group && (
            <p className="text-sm text-gray-600 mt-1">
              Group: {submission.group.name}
            </p>
          )}
          {submission.student && (
            <p className="text-sm text-gray-600 mt-1">
              Student: {submission.student.name}
            </p>
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(submission.status)}`}>
          {submission.status}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
          <a 
            href={submission.submission_url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 truncate"
          >
            {submission.submission_url}
          </a>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Submitted: {new Date(submission.submitted_at).toLocaleString()}
        </div>
      </div>

      {submission.grade && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-green-800">Score</span>
            <span className="text-2xl font-bold text-green-900">{submission.grade.score}</span>
          </div>
          {submission.grade.feedback && (
            <p className="text-sm text-green-700 mt-2">{submission.grade.feedback}</p>
          )}
        </div>
      )}

      <div className="flex gap-2">
        <Link
          to={`/submissions/${submission.id}`}
          className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
        >
          View Details
        </Link>
        {isProfessor() && submission.status !== 'graded' && (
          <Link
            to={`/submissions/${submission.id}/grade`}
            className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
          >
            Grade
          </Link>
        )}
      </div>
    </div>
  );
};

export default SubmissionCard;