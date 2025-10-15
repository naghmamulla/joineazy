import api from '../utils/api';
import { getSubmissionsByProject } from '../services/submissionService';

export async function createProject(projectData) {
  try {
    const response = await api.post('/project', projectData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to create project' 
    };
  }
}

export async function getAllProjects() {
  try {
    const response = await api.get('/project');
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch projects' 
    };
  }
}

export async function getProjectById(id) {
  try {
    const response = await api.get(`/project/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch project' 
    };
  }
}

export async function updateProject(id, projectData) {
  try {
    const response = await api.put(`/project/${id}`, projectData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to update project' 
    };
  }
}

export async function deleteProject(id) {
  try {
    const response = await api.delete(`/project/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to delete project' 
    };
  }
}