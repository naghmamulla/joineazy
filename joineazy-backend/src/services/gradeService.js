const { Grade, Submission, User } = require('../models');

const createGrade = async (gradeData) => {
  // Validate submission exists
  const submission = await Submission.findByPk(gradeData.submission_id);
  if (!submission) {
    throw new Error('Submission not found');
  }

  // Check if already graded
  const existingGrade = await Grade.findOne({
    where: { submission_id: gradeData.submission_id }
  });
  if (existingGrade) {
    throw new Error('Submission already graded');
  }

  // Validate score
  if (gradeData.score < 0 || gradeData.score > 100) {
    throw new Error('Score must be between 0 and 100');
  }

  // Update submission status
  await submission.update({ status: 'graded' });

  return await Grade.create(gradeData);
};

const getGradeBySubmission = async (submissionId) => {
  return await Grade.findOne({
    where: { submission_id: submissionId },
    include: [
      { model: User, as: 'professor', attributes: ['id', 'name', 'email'] }
    ]
  });
};

const getGradesByProfessor = async (professorId) => {
  return await Grade.findAll({
    where: { professor_id: professorId },
    include: [
      { model: Submission, as: 'submission' }
    ]
  });
};

const updateGrade = async (id, updateData) => {
  await Grade.update(updateData, { where: { id } });
  return await Grade.findByPk(id);
};

module.exports = {
  createGrade,
  getGradeBySubmission,
  getGradesByProfessor,
  updateGrade
};