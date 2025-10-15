const User = require('./User');
const Project = require('./Project');
const Group = require('./Group');
const GroupMember = require('./GroupMember');
const Submission = require('./Submission');
const Grade = require('./Grade');

// Project belongs to Professor
Project.belongsTo(User, { foreignKey: 'professor_id', as: 'professor' });

// Group belongs to Project
Group.belongsTo(Project, { foreignKey: 'project_id', as: 'project' });
Project.hasMany(Group, { foreignKey: 'project_id', as: 'groups' });

// Group has Team Lead
Group.belongsTo(User, { foreignKey: 'team_lead_id', as: 'teamLead' });

// GroupMember relationships
GroupMember.belongsTo(Group, { foreignKey: 'group_id', as: 'group' });
GroupMember.belongsTo(User, { foreignKey: 'student_id', as: 'student' });

// Submission relationships
Submission.belongsTo(Project, { foreignKey: 'project_id', as: 'project' });
Submission.belongsTo(User, { foreignKey: 'student_id', as: 'student' });
Submission.belongsTo(Group, { foreignKey: 'group_id', as: 'group' });

// Grade relationships
Grade.belongsTo(Submission, { foreignKey: 'submission_id', as: 'submission' });
Grade.belongsTo(User, { foreignKey: 'professor_id', as: 'professor' });
Submission.hasOne(Grade, { foreignKey: 'submission_id', as: 'grade' });

module.exports = { User, Project, Group, GroupMember, Submission, Grade };