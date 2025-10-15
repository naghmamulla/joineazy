import { useState, useEffect } from 'react';
import { getAllProjects, deleteProject } from '../../services/projectService';
import { getSubmissionStatus } from '../../services/submissionService';
import { isProfessor } from '../../utils/auth';
import ProjectCard from './ProjectCard';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [submissionStatuses, setSubmissionStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    const response = await getAllProjects();
    if (response.success) {
      setProjects(response.data);
      
      // Fetch submission status for each project (students only)
      if (!isProfessor()) {
        const statuses = {};
        for (const project of response.data) {
          const statusResponse = await getSubmissionStatus(project.id);
          if (statusResponse.success) {
            statuses[project.id] = statusResponse.data;
          }
        }
        setSubmissionStatuses(statuses);
      }
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    const response = await deleteProject(id);
    if (response.success) {
      setProjects(projects.filter(p => p.id !== id));
      alert('Project deleted successfully!');
    } else {
      alert(response.message);
    }
  };

  const getFilteredProjects = () => {
    if (filter === 'all') return projects;
    return projects.filter(p => p.type === filter);
  };

  const filteredProjects = getFilteredProjects();

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
        <p className="text-gray-500 mt-4">Loading projects...</p>
      </div>
    );
  }

  return (
    <div>
      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition duration-150 ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setFilter('group')}
            className={`px-4 py-2 rounded-lg font-medium transition duration-150 ${
              filter === 'group'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Group ({projects.filter(p => p.type === 'group').length})
          </button>
          <button
            onClick={() => setFilter('individual')}
            className={`px-4 py-2 rounded-lg font-medium transition duration-150 ${
              filter === 'individual'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Individual ({projects.filter(p => p.type === 'individual').length})
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <svg className="w-20 h-20 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-700 mt-4">No projects found</h3>
          <p className="text-gray-500 mt-2">
            {filter === 'all' 
              ? isProfessor() 
                ? 'You haven\'t created any projects yet.' 
                : 'You are not assigned to any projects yet.'
              : `No ${filter} projects found.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              submissionStatus={submissionStatuses[project.id]}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;