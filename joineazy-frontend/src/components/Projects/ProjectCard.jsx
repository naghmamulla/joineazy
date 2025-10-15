import { Link } from 'react-router-dom';
import { isProfessor } from '../../utils/auth';

const ProjectCard = ({ project, submissionStatus, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      onDelete(project.id);
    }
  };

  const isOverdue = new Date(project.deadline) < new Date();

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition duration-150">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <Link to={`/projects/${project.id}`} className="hover:text-blue-600">
            <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
          </Link>
          <p className="text-gray-600 mt-2 line-clamp-3">{project.description}</p>
        </div>
        {isProfessor() && (
          <div className="flex gap-2 ml-4">
            <Link
              to={`/projects/edit/${project.id}`}
              className="text-blue-600 hover:text-blue-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </Link>
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full capitalize font-medium">
          {project.type}
        </span>
        <span className={`text-xs px-3 py-1 rounded-full font-medium ${
          isOverdue 
            ? 'bg-red-100 text-red-800' 
            : 'bg-green-100 text-green-800'
        }`}>
          {isOverdue ? 'Overdue' : 'Active'}
        </span>
        {submissionStatus?.submitted && (
          <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-medium">
            Submitted
          </span>
        )}
        {isProfessor() && project.groups && project.groups.length > 0 && (
          <span className="text-xs bg-gray-100 text-gray-800 px-3 py-1 rounded-full font-medium">
            {project.groups.length} Group{project.groups.length > 1 ? 's' : ''}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          <span className="font-medium">Deadline:</span>{' '}
          {new Date(project.deadline).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
        <Link
          to={`/projects/${project.id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;