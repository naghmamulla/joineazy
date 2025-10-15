const { GroupMember, User } = require('../models');

const addMember = async (groupId, studentId) => {
  return await GroupMember.create({
    group_id: groupId,
    student_id: studentId
  });
};

const getGroupMembers = async (groupId) => {
  return await GroupMember.findAll({
    where: { group_id: groupId },
    include: [
      { model: User, as: 'student', attributes: ['id', 'name', 'email'] }
    ]
  });
};

const removeMember = async (groupId, studentId) => {
  return await GroupMember.destroy({
    where: { group_id: groupId, student_id: studentId }
  });
};

module.exports = {
  addMember,
  getGroupMembers,
  removeMember
};