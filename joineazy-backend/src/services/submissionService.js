const { Submission, Project, User, Group, GroupMember, Grade } = require('../models');

const createSubmission = async (submissionData) => {
  const project = await Project.findByPk(submissionData.project_id);
  
  if (!project) {
    throw new Error('Project not found');
  }

  // Check deadline
  if (new Date() > new Date(project.deadline)) {
    throw new Error('Submission deadline has passed');
  }

  // Validate based on project type
  if (project.type === 'individual') {
    if (!submissionData.student_id) {
      throw new Error('Individual projects require student_id');
    }
    
    // Check if student already submitted
    const existingSubmission = await Submission.findOne({
      where: {
        project_id: submissionData.project_id,
        student_id: submissionData.student_id
      }
    });
    
    if (existingSubmission) {
      throw new Error('You have already submitted this project. Use update instead.');
    }
    
    submissionData.group_id = null;
    
  } else if (project.type === 'group') {
    if (!submissionData.group_id) {
      throw new Error('Group projects require group_id');
    }
    
    // Check if group already submitted
    const existingSubmission = await Submission.findOne({
      where: {
        project_id: submissionData.project_id,
        group_id: submissionData.group_id
      }
    });
    
    if (existingSubmission) {
      throw new Error('Your group has already submitted this project. Use update instead.');
    }
    
    submissionData.student_id = null;
  }

  return await Submission.create(submissionData);
};

const getSubmissionById = async (id) => {
  return await Submission.findByPk(id, {
    include: [
      { model: Project, as: 'project' },
      { model: User, as: 'student', attributes: ['id', 'name', 'email'] },
      { model: Group, as: 'group' },
      { model: Grade, as: 'grade' }
    ]
  });
};

const getSubmissionsByProject = async (projectId) => {
  return await Submission.findAll({
    where: { project_id: projectId },
    include: [
      { model: User, as: 'student', attributes: ['id', 'name', 'email'] },
      { model: Group, as: 'group' },
      { model: Grade, as: 'grade' }
    ]
  });
};

const getSubmissionsByStudent = async (studentId) => {
  return await Submission.findAll({
    where: { student_id: studentId },
    include: [
      { model: Project, as: 'project' },
      { model: Grade, as: 'grade' }
    ]
  });
};

const getSubmissionsByGroup = async (groupId) => {
  return await Submission.findAll({
    where: { group_id: groupId },
    include: [
      { model: Project, as: 'project' },
      { model: Grade, as: 'grade' }
    ]
  });
};

// Get submission for a project by student (checks both individual and group)
const getSubmissionForProjectByStudent = async (projectId, studentId) => {
  const project = await Project.findByPk(projectId);
  
  if (!project) {
    throw new Error('Project not found');
  }

  if (project.type === 'individual') {
    // Check individual submission
    return await Submission.findOne({
      where: {
        project_id: projectId,
        student_id: studentId
      },
      include: [{ model: Grade, as: 'grade' }]
    });
  } else {
    // Check group submission - find student's group first
    const membership = await GroupMember.findOne({
      where: { student_id: studentId },
      include: [{
        model: Group,
        as: 'group',
        where: { project_id: projectId }
      }]
    });

    if (!membership) {
      return null; // Student not in any group for this project
    }

    // Find submission for this group
    return await Submission.findOne({
      where: {
        project_id: projectId,
        group_id: membership.group.id
      },
      include: [{ model: Grade, as: 'grade' }]
    });
  }
};

// Check if student can edit submission
const canStudentEditSubmission = async (submissionId, studentId) => {
  const submission = await Submission.findByPk(submissionId, {
    include: [{ model: Project, as: 'project' }]
  });

  if (!submission) {
    return { canEdit: false, reason: 'Submission not found' };
  }

  // Check if already graded
  if (submission.status === 'graded') {
    return { canEdit: false, reason: 'Submission already graded' };
  }

  // Check deadline
  if (new Date() > new Date(submission.project.deadline)) {
    return { canEdit: false, reason: 'Deadline has passed' };
  }

  // Check if student owns the submission (individual)
  if (submission.student_id === studentId) {
    return { canEdit: true, reason: 'Owner' };
  }

  // Check if student is in the group (group project)
  if (submission.group_id) {
    const isMember = await GroupMember.findOne({
      where: {
        group_id: submission.group_id,
        student_id: studentId
      }
    });

    if (isMember) {
      return { canEdit: true, reason: 'Group member' };
    }
  }

  return { canEdit: false, reason: 'Not authorized' };
};

const updateSubmission = async (id, updateData) => {
  const submission = await Submission.findByPk(id, {
    include: [{ model: Project, as: 'project' }]
  });

  if (!submission) {
    throw new Error('Submission not found');
  }

  // Check if already graded
  if (submission.status === 'graded') {
    throw new Error('Cannot update graded submission');
  }

  // Check deadline
  if (new Date() > new Date(submission.project.deadline)) {
    throw new Error('Cannot update after deadline');
  }

  await submission.update(updateData);
  return await getSubmissionById(id);
};

const deleteSubmission = async (id) => {
  return await Submission.destroy({ where: { id } });
};

module.exports = {
  createSubmission,
  getSubmissionById,
  getSubmissionsByProject,
  getSubmissionsByStudent,
  getSubmissionsByGroup,
  getSubmissionForProjectByStudent,
  canStudentEditSubmission,
  updateSubmission,
  deleteSubmission
};