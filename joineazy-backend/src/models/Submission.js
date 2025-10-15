const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Submission = sequelize.define('Submission', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  project_id: { type: DataTypes.INTEGER, allowNull: false },
  student_id: { type: DataTypes.INTEGER, allowNull: true },  // For individual
  group_id: { type: DataTypes.INTEGER, allowNull: true },    // For group
  submission_url: { type: DataTypes.STRING, allowNull: false },
  submitted_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: {
    type: DataTypes.ENUM('pending', 'reviewed', 'graded'),
    defaultValue: 'pending'
  }
}, {
  tableName: 'submissions',
  timestamps: false
});

module.exports = Submission;