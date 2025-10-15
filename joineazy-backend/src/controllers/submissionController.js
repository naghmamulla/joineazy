const submissionService = require('../services/submissionService');
const projectService = require('../services/projectService');
const { GroupMember } = require('../models');

const createSubmission = async (req, res) => {
  try {
    const { project_id, group_id } = req.body;
    const submission_url = req.file ? req.file.path : req.body.submission_url;
    
    if (!submission_url) {
      return res.status(400).json({ error: 'Submission file or URL required' });
    }

    const project = await projectService.getProjectById(project_id);
    
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const submissionData = {
      project_id,
      submission_url,
      status: 'pending'
    };

    if (project.type === 'individual') {
      submissionData.student_id = req.user.id;
    } else {
      // Verify student is a member of the group they're submitting for
      const isMember = await GroupMember.findOne({
        where: {
          group_id: group_id,
          student_id: req.user.id
        }
      });

      if (!isMember) {
        return res.status(403).json({ 
          error: 'You are not a member of this group' 
        });
      }

      submissionData.group_id = group_id;
    }

    const submission = await submissionService.createSubmission(submissionData);
    
    res.status(201).json({
      success: true,
      message: 'Submission created successfully',
      data: submission
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getSubmission = async (req, res) => {
  try {
    const submission = await submissionService.getSubmissionById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    res.json(submission);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listSubmissionsByProject = async (req, res) => {
  try {
    const submissions = await submissionService.getSubmissionsByProject(req.params.projectId);
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get my submissions (includes both individual and group submissions)
const listMySubmissions = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'This endpoint is for students only' });
    }

    // Get individual submissions
    const individualSubmissions = await submissionService.getSubmissionsByStudent(req.user.id);

    // Get group submissions
    const groupMemberships = await GroupMember.findAll({
      where: { student_id: req.user.id }
    });

    const groupSubmissions = [];
    for (const membership of groupMemberships) {
      const submissions = await submissionService.getSubmissionsByGroup(membership.group_id);
      groupSubmissions.push(...submissions);
    }

    // Combine and remove duplicates
    const allSubmissions = [...individualSubmissions, ...groupSubmissions];
    
    res.json({
      success: true,
      count: allSubmissions.length,
      data: allSubmissions
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Check submission status for a project
const checkSubmissionStatus = async (req, res) => {
  try {
    if (req.user.role !== 'student') {
      return res.status(403).json({ message: 'This endpoint is for students only' });
    }

    const { projectId } = req.params;
    const submission = await submissionService.getSubmissionForProjectByStudent(
      projectId, 
      req.user.id
    );

    if (!submission) {
      return res.json({
        submitted: false,
        message: 'No submission found for this project'
      });
    }

    // Check if student can edit
    const editPermission = await submissionService.canStudentEditSubmission(
      submission.id,
      req.user.id
    );

    res.json({
      submitted: true,
      submission: submission,
      canEdit: editPermission.canEdit,
      editReason: editPermission.reason
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateSubmission = async (req, res) => {
  try {
    // Check if student can edit
    const permission = await submissionService.canStudentEditSubmission(
      req.params.id,
      req.user.id
    );

    if (!permission.canEdit) {
      return res.status(403).json({ 
        error: `Cannot edit submission: ${permission.reason}` 
      });
    }

    const submission_url = req.file ? req.file.path : req.body.submission_url;
    
    const updateData = {
      submission_url,
      submitted_at: new Date()
    };

    const submission = await submissionService.updateSubmission(req.params.id, updateData);
    
    res.json({
      success: true,
      message: 'Submission updated successfully',
      data: submission
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteSubmission = async (req, res) => {
  try {
    // Check if student can edit (same permission for delete)
    const permission = await submissionService.canStudentEditSubmission(
      req.params.id,
      req.user.id
    );

    if (!permission.canEdit) {
      return res.status(403).json({ 
        error: `Cannot delete submission: ${permission.reason}` 
      });
    }

    await submissionService.deleteSubmission(req.params.id);
    
    res.json({ 
      success: true,
      message: 'Submission deleted successfully' 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createSubmission,
  getSubmission,
  listSubmissionsByProject,
  listMySubmissions,
  checkSubmissionStatus,
  updateSubmission,
  deleteSubmission
};