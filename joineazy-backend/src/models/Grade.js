const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Grade = sequelize.define('Grade', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  submission_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
  professor_id: { type: DataTypes.INTEGER, allowNull: false },
  score: { type: DataTypes.DECIMAL(5, 2), allowNull: false },
  feedback: { type: DataTypes.TEXT },
  graded_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'grades',
  timestamps: false
});

module.exports = Grade;