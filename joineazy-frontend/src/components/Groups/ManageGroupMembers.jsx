import { useState, useEffect } from 'react';
import { getGroupMembers, removeGroupMember } from '../../services/groupService';

const ManageGroupMembers = ({ groupId, onUpdate }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMembers();
  }, [groupId]);

  const fetchMembers = async () => {
    setLoading(true);
    const response = await getGroupMembers(groupId);
    if (response.success) {
      setMembers(response.data);
    }
    setLoading(false);
  };

  const handleRemove = async (studentId) => {
    if (!window.confirm('Are you sure you want to remove this member?')) return;

    const response = await removeGroupMember(groupId, studentId);
    if (response.success) {
      setMembers(members.filter(m => m.student_id !== studentId));
      if (onUpdate) onUpdate();
      alert('Member removed successfully');
    } else {
      alert(response.message);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="font-medium text-gray-800">Group Members ({members.length})</h4>
      
      {members.length === 0 ? (
        <p className="text-gray-500 text-sm py-4">No members in this group yet</p>
      ) : (
        <div className="space-y-2">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <p className="font-medium text-gray-800">{member.student.name}</p>
                <p className="text-sm text-gray-500">{member.student.email}</p>
                <p className="text-xs text-gray-400">
                  Joined: {new Date(member.joined_at).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => handleRemove(member.student_id)}
                className="text-red-600 hover:text-red-800 p-2"
                title="Remove member"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageGroupMembers;