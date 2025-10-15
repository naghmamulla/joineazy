const { Project, Group, GroupMember } = require('../models');

const createProject = async (projectData) => {
  return await Project.create(projectData);
};

const getProjectById = async (id) => {
  return await Project.findByPk(id, {
    include: [{ model: Group, as: 'groups' }]
  });
};

const getProjectsByProfessor = async (professorId) => {
  return await Project.findAll({
    where: { professor_id: professorId },
    include: [{ model: Group, as: 'groups' }]
  });
};

// Gets projects where student is a GROUP MEMBER
const getProjectsByStudent = async (studentId) => {
  const memberships = await GroupMember.findAll({
    where: { student_id: studentId },
    include: [{
      model: Group,
      as: 'group',
      include: [{ model: Project, as: 'project' }]
    }]
  });
  
  // Extract unique projects
  const projectMap = new Map();
  memberships.forEach(m => {
    const project = m.group.project;
    if (!projectMap.has(project.id)) {
      projectMap.set(project.id, project);
    }
  });
  
  return Array.from(projectMap.values());
};

const updateProject = async (id, updateData) => {
  await Project.update(updateData, { where: { id } });
  return await Project.findByPk(id);
};

const deleteProject = async (id) => {
  return await Project.destroy({ where: { id } });
};

module.exports = {
  createProject,
  getProjectById,
  getProjectsByProfessor,
  getProjectsByStudent,
  updateProject,
  deleteProject
};