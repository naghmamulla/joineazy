const gradeService = require('../services/gradeService');

const createGrade = async (req, res) => {
  try {
    if (req.user.role !== 'professor') {
      return res.status(403).json({ error: 'Only professors can grade submissions' });
    }

    const gradeData = {
      submission_id: req.body.submission_id,
      professor_id: req.user.id,
      score: req.body.score,
      feedback: req.body.feedback
    };

    const grade = await gradeService.createGrade(gradeData);
    res.status(201).json(grade);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getGradeBySubmission = async (req, res) => {
  try {
    const grade = await gradeService.getGradeBySubmission(req.params.submissionId);
    if (!grade) {
      return res.status(404).json({ message: 'Grade not found' });
    }
    res.json(grade);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listMyGrades = async (req, res) => {
  try {
    if (req.user.role !== 'professor') {
      return res.status(403).json({ message: 'Access denied' });
    }
    const grades = await gradeService.getGradesByProfessor(req.user.id);
    res.json(grades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateGrade = async (req, res) => {
  try {
    if (req.user.role !== 'professor') {
      return res.status(403).json({ error: 'Only professors can update grades' });
    }
    const updateData = { score: req.body.score, feedback: req.body.feedback };
    const grade = await gradeService.updateGrade(req.params.id, updateData);
    res.json(grade);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createGrade,
  getGradeBySubmission,
  listMyGrades,
  updateGrade
};