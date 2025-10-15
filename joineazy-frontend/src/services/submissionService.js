import api from '../utils/api';

export async function createSubmission(submissionData) {
  try {
    const response = await api.post('/submission', submissionData);
    return { success: true, data: response.data.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to create submission' 
    };
  }
}

export async function getSubmissionById(id) {
  try {
    const response = await api.get(`/submission/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch submission' 
    };
  }
}

export async function getSubmissionsByProject(projectId) {
  try {
    const response = await api.get(`/submission/project/${projectId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch submissions' 
    };
  }
}

export async function getMySubmissions() {
  try {
    const response = await api.get('/submission/my');
    return { success: true, data: response.data.data, count: response.data.count };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch submissions' 
    };
  }
}

export async function getSubmissionStatus(projectId) {
  try {
    const response = await api.get(`/submission/status/project/${projectId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to check submission status' 
    };
  }
}

export async function updateSubmission(id, submissionData) {
  try {
    const response = await api.put(`/submission/${id}`, submissionData);
    return { success: true, data: response.data.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to update submission' 
    };
  }
}

export async function deleteSubmission(id) {
  try {
    const response = await api.delete(`/submission/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to delete submission' 
    };
  }
}