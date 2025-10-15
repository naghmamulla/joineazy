import api from '../utils/api';

export async function createGrade(gradeData) {
  try {
    const response = await api.post('/grade', gradeData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || error.response?.data?.error || 'Failed to create grade' 
    };
  }
}

export async function getGradeBySubmission(submissionId) {
  try {
    const response = await api.get(`/grade/submission/${submissionId}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch grade' 
    };
  }
}

export async function getMyGrades() {
  try {
    const response = await api.get('/grade/my');
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to fetch grades' 
    };
  }
}

export async function updateGrade(id, gradeData) {
  try {
    const response = await api.put(`/grade/${id}`, gradeData);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to update grade' 
    };
  }
}

export async function deleteGrade(id) {
  try {
    const response = await api.delete(`/grade/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { 
      success: false, 
      message: error.response?.data?.message || 'Failed to delete grade' 
    };
  }
}