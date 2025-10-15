const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/', gradeController.createGrade);
router.get('/my', gradeController.listMyGrades);
router.get('/submission/:submissionId', gradeController.getGradeBySubmission);
router.put('/:id', gradeController.updateGrade);

module.exports = router;