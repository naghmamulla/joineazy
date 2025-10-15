import api from '../utils/api';

export async function createGroup(groupData) {
  try {
    const response = await api.post('/group', groupData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to create group' 
    };
  }
}

export async function getGroupById(id) {
  try {
    const response = await api.get(`/group/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch group' 
    };
  }
}

export async function getGroupsByProject(projectId) {
  try {
    const response = await api.get(`/group/project/${projectId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch groups' 
    };
  }
}

export async function updateGroup(id, groupData) {
  try {
    const response = await api.put(`/group/${id}`, groupData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to update group' 
    };
  }
}

export async function deleteGroup(id) {
  try {
    const response = await api.delete(`/group/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to delete group' 
    };
  }
}

// Group Member APIs
export async function addGroupMember(groupId, studentId) {
  try {
    const response = await api.post('/groupmember', {
      group_id: groupId,
      student_id: studentId
    });
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to add member' 
    };
  }
}

export async function getGroupMembers(groupId) {
  try {
    const response = await api.get(`/groupmember/group/${groupId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch members' 
    };
  }
}

export async function removeGroupMember(groupId, studentId) {
  try {
    const response = await api.delete(`/groupmember/group/${groupId}/student/${studentId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to remove member' 
    };
  }
}