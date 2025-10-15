const User = require('./User');
const Project = require('./Project');
const Group = require('./Group');
const GroupMember = require('./GroupMember');
const Submission = require('./Submission');
const Grade = require('./Grade');

// Load associations
require('./associations');

module.exports = { User, Project, Group, GroupMember, Submission, Grade };