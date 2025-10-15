const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const GroupMember = sequelize.define('GroupMember', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  group_id: { type: DataTypes.INTEGER, allowNull: false },
  student_id: { type: DataTypes.INTEGER, allowNull: false },
  joined_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
}, {
  tableName: 'group_members',
  timestamps: false
});

module.exports = GroupMember;