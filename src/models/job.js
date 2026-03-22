const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const User = require('./user');

const Job = sequelize.define('Job', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  company: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('applied', 'interview', 'offer', 'rejected'),
    defaultValue: 'applied',
  },
  notes: {
    type: DataTypes.TEXT,
  },
  appliedDate: {
    type: DataTypes.DATEONLY,
    defaultValue: DataTypes.NOW,
  },
});

Job.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Job, { foreignKey: 'userId' });

module.exports = Job;