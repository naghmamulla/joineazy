import { Link } from 'react-router-dom';
import { isProfessor } from '../../utils/auth';

const GroupCard = ({ group, projectId, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete group "${group.name}"?`)) {
      onDelete(group.id);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition duration-150">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{group.name}</h3>
          {group.teamLead && (
            <p className="text-sm text-gray-600 mt-1">
              Team Lead: {group.teamLead.name}
            </p>
          )}
        </div>
        {isProfessor() && (
          <div className="flex gap-2">
            <Link
              to={`/projects/${projectId}/groups/${group.id}/manage`}
              className="text-blue-600 hover:text-blue-800"
              title="Manage Members"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </Link>
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800"
              title="Delete Group"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div className="text-sm text-gray-500">
        Created: {new Date(group.created_at).toLocaleDateString()}
      </div>
    </div>
  );
};

export default GroupCard;