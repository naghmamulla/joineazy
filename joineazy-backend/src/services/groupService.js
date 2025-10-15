const { Group, User } = require('../models');

const createGroup = async (groupData) => {
  return await Group.create(groupData);
};

const getGroupById = async (id) => {
  return await Group.findByPk(id, {
    include: [
      { model: User, as: 'teamLead', attributes: ['id', 'name', 'email'] }
    ]
  });
};

const getGroupsByProject = async (projectId) => {
  return await Group.findAll({
    where: { project_id: projectId },
    include: [
      { model: User, as: 'teamLead', attributes: ['id', 'name', 'email'] }
    ]
  });
};

const updateGroup = async (id, updateData) => {
  await Group.update(updateData, { where: { id } });
  return await Group.findByPk(id);
};

const deleteGroup = async (id) => {
  return await Group.destroy({ where: { id } });
};

module.exports = {
  createGroup,
  getGroupById,
  getGroupsByProject,
  updateGroup,
  deleteGroup
};