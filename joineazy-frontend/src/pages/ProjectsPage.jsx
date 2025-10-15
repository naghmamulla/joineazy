import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import ProjectList from '../components/Projects/ProjectList';
import { isProfessor } from '../utils/auth';

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              {isProfessor() ? 'My Projects' : 'All Projects'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isProfessor() 
                ? 'Manage your projects and track submissions' 
                : 'View and submit your work for available projects'}
            </p>
          </div>
          {isProfessor() && (
            <Link
              to="/projects/create"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition duration-150 flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Create Project
            </Link>
          )}
        </div>
        <ProjectList />
      </div>
    </div>
  );
};

export default ProjectsPage;