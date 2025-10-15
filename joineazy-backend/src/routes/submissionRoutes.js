const express = require('express');
const router = express.Router();
const submissionController = require('../controllers/submissionController');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../utils/multer');

router.use(authMiddleware);

// Create submission (with optional file upload)
router.post('/', upload.single('file'), submissionController.createSubmission);

// Get my submissions (includes both individual and group submissions)
router.get('/my', submissionController.listMySubmissions);

// Check submission status for a specific project
router.get('/status/project/:projectId', submissionController.checkSubmissionStatus);

// Get submissions by project ID (professors)
router.get('/project/:projectId', submissionController.listSubmissionsByProject);

// Get single submission
router.get('/:id', submissionController.getSubmission);

// Update submission (checks edit permission)
router.put('/:id', upload.single('file'), submissionController.updateSubmission);

// Delete submission (checks edit permission)
router.delete('/:id', submissionController.deleteSubmission);

module.exports = router;