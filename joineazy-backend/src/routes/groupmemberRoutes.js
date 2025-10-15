const express = require('express');
const router = express.Router();
const groupMemberController = require('../controllers/groupmemberController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.post('/', groupMemberController.addMember);
router.get('/group/:groupId', groupMemberController.listMembers);
router.delete('/group/:groupId/student/:studentId', groupMemberController.removeMember);

module.exports = router;