import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById } from '../services/projectService';
import { getSubmissionStatus } from '../services/submissionService';
import { getGroupMembers } from '../services/groupService';
import { getCurrentUser } from '../utils/auth';
import Navbar from '../components/Navbar/Navbar';
import SubmissionForm from '../components/Submissions/SubmissionForm';

const SubmitProjectPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [project, setProject] = useState(null);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [myGroupId, setMyGroupId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    
    const projectResponse = await getProjectById(id);
    if (projectResponse.success) {
      setProject(projectResponse.data);
      
      // Find student's group if group project
      if (projectResponse.data.type === 'group' && projectResponse.data.groups) {
        for (const group of projectResponse.data.groups) {
          const membersResponse = await getGroupMembers(group.id);
          if (membersResponse.success) {
            const isMember = membersResponse.data.some(m => m.student_id === user.id);
            if (isMember) {
              setMyGroupId(group.id);
              break;
            }
          }
        }
      }
      
      // Get submission status
      const statusResponse = await getSubmissionStatus(id);
      if (statusResponse.success) {
        setSubmissionStatus(statusResponse.data);
      }
    } else {
      alert('Project not found');
      navigate('/projects');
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

  if (!project) return null;

  // Check if deadline passed
  const isOverdue = new Date(project.deadline) < new Date();
  if (isOverdue && !submissionStatus?.submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <svg className="w-16 h-16 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h2 className="text-2xl font-bold text-red-800 mt-4">Submission Deadline Passed</h2>
            <p className="text-red-600 mt-2">
              The deadline for this project was {new Date(project.deadline).toLocaleDateString()}
            </p>
            <button
              onClick={() => navigate('/projects')}
              className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition duration-150"
            >
              Back to Projects
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Check if student is in a group for group projects
  if (project.type === 'group' && !myGroupId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
            <svg className="w-16 h-16 mx-auto text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-2xl font-bold text-yellow-800 mt-4">Not Assigned to a Group</h2>
            <p className="text-yellow-700 mt-2">
              You need to be part of a group to submit this project. Please contact your professor.
            </p>
            <button
              onClick={() => navigate('/projects')}
              className="mt-6 bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-medium transition duration-150"
            >
              Back to Projects
            </button>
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
            onClick={() => navigate(`/projects/${id}`)}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Project
          </button>
        </div>

        {/* Project Info */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{project.title}</h1>
          <p className="text-gray-600">{project.description}</p>
          <div className="flex gap-4 mt-4 text-sm text-gray-500">
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Deadline: {new Date(project.deadline).toLocaleString()}
            </div>
            <div className="flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              Type: {project.type}
            </div>
          </div>
        </div>

        {/* Submission Form */}
        <SubmissionForm 
          project={project} 
          groupId={myGroupId}
          existingSubmission={submissionStatus?.submitted ? submissionStatus.submission : null}
        />
      </div>
    </div>
  );
};

export default SubmitProjectPage;