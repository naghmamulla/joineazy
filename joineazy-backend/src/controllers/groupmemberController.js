const groupMemberService = require('../services/groupMemberService');

const addMember = async (req, res) => {
  try {
    const { group_id, student_id } = req.body;
    const member = await groupMemberService.addMember(group_id, student_id);
    res.status(201).json(member);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const listMembers = async (req, res) => {
  try {
    const members = await groupMemberService.getGroupMembers(req.params.groupId);
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const removeMember = async (req, res) => {
  try {
    const { groupId, studentId } = req.params;
    await groupMemberService.removeMember(groupId, studentId);
    res.json({ message: 'Member removed' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  addMember,
  listMembers,
  removeMember
};