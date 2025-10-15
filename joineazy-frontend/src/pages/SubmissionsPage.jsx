import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMySubmissions,getSubmissionsByProject } from '../services/submissionService';
import { getAllProjects } from '../services/projectService';
import { isProfessor } from '../utils/auth';
import Navbar from '../components/Navbar/Navbar';
import SubmissionCard from '../components/Submissions/SubmissionCard';

const SubmissionsPage = () => {
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    
    if (isProfessor()) {
      // Fetch all projects first
      const projectsResponse = await getAllProjects();
      if (projectsResponse.success) {
        setProjects(projectsResponse.data);
        
        // Fetch submissions for all projects
        const allSubmissions = [];
        for (const project of projectsResponse.data) {
          const { getSubmissionsByProject } = await import('../services/submissionService');
          const response = await getSubmissionsByProject(project.id);
          if (response.success) {
            allSubmissions.push(...response.data);
          }
        }
        setSubmissions(allSubmissions);
      }
    } else {
      // Students: fetch their own submissions
      const response = await getMySubmissions();
      if (response.success) {
        setSubmissions(response.data);
      }
    }
    
    setLoading(false);
  };

  const getFilteredSubmissions = () => {
    if (selectedProject === 'all') return submissions;
    return submissions.filter(s => s.project_id === parseInt(selectedProject));
  };

  const filteredSubmissions = getFilteredSubmissions();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isProfessor() ? 'All Submissions' : 'My Submissions'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isProfessor() 
                ? 'Review and grade student submissions' 
                : 'Track your project submissions and grades'}
            </p>
          </div>
        </div>

        {/* Filter by Project (Professor Only) */}
        {isProfessor() && projects.length > 0 && (
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Project
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Projects ({submissions.length})</option>
              {projects.map((project) => {
                const count = submissions.filter(s => s.project_id === project.id).length;
                return (
                  <option key={project.id} value={project.id}>
                    {project.title} ({count})
                  </option>
                );
              })}
            </select>
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading submissions...</p>
          </div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <svg className="w-20 h-20 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mt-4">No submissions found</h3>
            <p className="text-gray-500 mt-2">
              {isProfessor() 
                ? 'Students haven\'t submitted any projects yet.' 
                : 'You haven\'t submitted any projects yet.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSubmissions.map((submission) => (
              <SubmissionCard key={submission.id} submission={submission} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionsPage;