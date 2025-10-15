import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getGroupById, updateGroup, addGroupMember, getGroupMembers } from '../services/groupService';
import Navbar from '../components/Navbar/Navbar';
import ManageGroupMembers from '../components/Groups/ManageGroupMembers';

const ManageGroupsPage = () => {
  const { projectId, groupId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [addError, setAddError] = useState('');

  useEffect(() => {
    fetchGroup();
  }, [groupId]);

  const fetchGroup = async () => {
    setLoading(true);
    const response = await getGroupById(groupId);
    if (response.success) {
      setGroup(response.data);
    } else {
      alert('Group not found');
      navigate(`/projects/${projectId}`);
    }
    setLoading(false);
  };

  const handleAddMember = async (e) => {
    e.preventDefault();
    
    if (!studentId.trim()) {
      setAddError('Student ID is required');
      return;
    }

    const response = await addGroupMember(groupId, parseInt(studentId));
    if (response.success) {
      setStudentId('');
      setShowAddMember(false);
      setAddError('');
      alert('Member added successfully!');
      fetchGroup(); // Refresh
    } else {
      setAddError(response.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-500 mt-4">Loading group...</p>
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
            onClick={() => navigate(`/projects/${projectId}`)}
            className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Project
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Manage Group: {group?.name}</h1>
          <p className="text-gray-600">Add or remove members from this group</p>
        </div>

        {/* Add Member Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Add Member</h2>
            {!showAddMember && (
              <button
                onClick={() => setShowAddMember(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition duration-150"
              >
                Add Member
              </button>
            )}
          </div>

          {showAddMember && (
            <form onSubmit={handleAddMember} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Student ID *
                </label>
                <input
                  type="number"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value);
                    setAddError('');
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter student ID"
                />
                {addError && <p className="text-red-500 text-xs mt-1">{addError}</p>}
                <p className="text-xs text-gray-500 mt-1">
                  Enter the numeric ID of the student you want to add
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-medium transition duration-150"
                >
                  Add Student
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddMember(false);
                    setStudentId('');
                    setAddError('');
                  }}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded font-medium transition duration-150"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Members List */}
        <div className="bg-white rounded-lg shadow p-6">
          <ManageGroupMembers groupId={groupId} onUpdate={fetchGroup} />
        </div>
      </div>
    </div>
  );
};

export default ManageGroupsPage;