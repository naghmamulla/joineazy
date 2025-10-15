const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const projectRoutes = require('./projectRoutes');
const groupRoutes = require('./groupRoutes');
const groupMemberRoutes = require('./groupmemberRoutes');
const submissionRoutes = require('./submissionRoutes');
const gradeRoutes = require('./gradeRoutes');

router.use('/auth', authRoutes);
router.use('/project', projectRoutes);
router.use('/group', groupRoutes);
router.use('/groupmember', groupMemberRoutes);
router.use('/submission', submissionRoutes);
router.use('/grade', gradeRoutes);

router.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

module.exports = router;