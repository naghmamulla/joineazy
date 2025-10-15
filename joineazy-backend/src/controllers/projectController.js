const projectService = require('../services/projectService');

const createProject = async (req, res) => {
  try {
    const projectData = { ...req.body, professor_id: req.user.id };
    const project = await projectService.createProject(projectData);
    res.status(201).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getProject = async (req, res) => {
  try {
    const project = await projectService.getProjectById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const listProjects = async (req, res) => {
  try {
    let projects;
    if (req.user.role === 'professor') {
      // Professor gets their CREATED projects
      projects = await projectService.getProjectsByProfessor(req.user.id);
    } else {
      // Student gets projects where they are a GROUP MEMBER
      projects = await projectService.getProjectsByStudent(req.user.id);
    }
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateProject = async (req, res) => {
  try {
    const project = await projectService.updateProject(req.params.id, req.body);
    res.json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    await projectService.deleteProject(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createProject,
  getProject,
  listProjects,
  updateProject,
  deleteProject
};