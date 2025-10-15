import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProjectById, deleteProject } from '../services/projectService';
import { getGroupsByProject, deleteGroup, addGroupMember, getGroupMembers } from '../services/groupService';
import { getSubmissionStatus, getSubmissionsByProject } from '../services/submissionService';
import { isProfessor, getCurrentUser } from '../utils/auth';
import Navbar from '../components/Navbar/Navbar';
import GroupCard from '../components/Groups/GroupCard';
import CreateGroup from '../components/Groups/CreateGroup';

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [project, setProject] = useState(null);
  const [groups, setGroups] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [myGroup, setMyGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateGroup, setShowCreateGroup] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    
    const projectResponse = await getProjectById(id);
    if (projectResponse.success) {
      setProject(projectResponse.data);
    } else {
      alert('Project not found');
      navigate('/projects');
      return;
    }

    const groupsResponse = await getGroupsByProject(id);
    if (groupsResponse.success) {
      setGroups(groupsResponse.data);
      
      // Find student's group
      if (!isProfessor()) {
        for (const group of groupsResponse.data) {
          const membersResponse = await getGroupMembers(group.id);
          if (membersResponse.success) {
            const isMember = membersResponse.data.some(m => m.student_id === user.id);
            if (isMember) {
              setMyGroup(group);
              break;
            }
          }
        }
        
        // Get submission status
        const statusResponse = await getSubmissionStatus(id);
        if (statusResponse.success) {
          setSubmissionStatus(statusResponse.data);
        }
      }
    }

    if (isProfessor()) {
      const submissionsResponse = await getSubmissionsByProject(id);
      if (submissionsResponse.success) {
        setSubmissions(submissionsResponse.data);
      }
    }

    setLoading(false);
  };

  const handleDeleteProject = async () => {
    if (!window.confirm('Are you sure you want to delete this project? This will delete all groups and submissions.')) {
      return;
    }

    const response = await deleteProject(id);
    if (response.success) {
      alert('Project deleted successfully!');
      navigate('/projects');
    } else {
      alert(response.message);
    }
  };

  const handleDeleteGroup = async (groupId) => {
    const response = await deleteGroup(groupId);
    if (response.success) {
      setGroups(groups.filter(g => g.id !== groupId));
      alert('Group deleted successfully!');
    } else {
      alert(response.message);
    }
  };

  const handleCreateGroup = (newGroup) => {
    setGroups([...groups, newGroup]);
    setShowCreateGroup(false);
    alert('Group created successfully!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading project...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return null;
  }

  const isOverdue = new Date(project.deadline) < new Date();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-800">{project.title}</h1>
              <p className="text-gray-600 mt-2">{project.description}</p>
            </div>
            {isProfessor() && (
              <div className="flex gap-2 ml-4">
                <Link
                  to={`/projects/edit/${project.id}`}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
                >
                  Edit Project
                </Link>
                <button
                  onClick={handleDeleteProject}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 mt-4">
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span className="capitalize font-medium">{project.type} Project</span>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className={isOverdue ? 'text-red-600 font-medium' : ''}>
                Deadline: {new Date(project.deadline).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            {isOverdue && (
              <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                Overdue
              </span>
            )}
          </div>

          {/* Student submission status */}
          {!isProfessor() && submissionStatus && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              {submissionStatus.submitted ? (
                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <svg className="w-6 h-6 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <p className="font-medium text-green-800">Submission Completed</p>
                      <p className="text-sm text-green-600">Status: {submissionStatus.submission.status}</p>
                    </div>
                  </div>
                  {submissionStatus.canEdit && !submissionStatus.submission.grade && (
                    <Link
                      to={`/projects/${project.id}/submit`}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
                    >
                      Update Submission
                    </Link>
                  )}
                </div>
              ) : (
                <Link
                  to={`/projects/${project.id}/submit`}
                  className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition duration-150"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Submit Project
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Groups Section */}
        {project.type === 'group' && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Groups ({groups.length})
              </h2>
              {isProfessor() && (
                <button
                  onClick={() => setShowCreateGroup(!showCreateGroup)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
                >
                  {showCreateGroup ? 'Cancel' : 'Create Group'}
                </button>
              )}
            </div>

            {showCreateGroup && (
              <div className="mb-6">
                <CreateGroup
                  projectId={project.id}
                  onSuccess={handleCreateGroup}
                  onCancel={() => setShowCreateGroup(false)}
                />
              </div>
            )}

            {!isProfessor() && myGroup && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <p className="text-blue-800 font-medium">
                  You are a member of: {myGroup.name}
                </p>
              </div>
            )}

            {groups.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No groups created yet for this project
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groups.map((group) => (
                  <GroupCard
                    key={group.id}
                    group={group}
                    projectId={project.id}
                    onDelete={handleDeleteGroup}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Submissions Section (Professor Only) */}
        {isProfessor() && (
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Submissions ({submissions.length})
              </h2>
              <Link
                to="/submissions"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                View All Submissions →
              </Link>
            </div>

            {submissions.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No submissions yet for this project
              </p>
            ) : (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">
                          {submission.group?.name || submission.student?.name}
                        </p>
                        <a 
                          href={submission.submission_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800 truncate block mt-1"
                        >
                          {submission.submission_url}
                        </a>
                        <p className="text-xs text-gray-500 mt-1">
                          Submitted: {new Date(submission.submitted_at).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                          submission.status === 'graded' 
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {submission.status}
                        </span>
                        {submission.status !== 'graded' && (
                          <Link
                            to={`/submissions/${submission.id}/grade`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition duration-150"
                          >
                            Grade
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetailsPage;