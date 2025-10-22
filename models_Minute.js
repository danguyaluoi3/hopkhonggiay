const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Meeting = require('./Meeting');
const User = require('./User');

const Minute = sequelize.define('Minute', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  meeting_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Meeting,
      key: 'id',
    }
  },
  content: {
    type: DataTypes.TEXT,
  },
  created_by: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  file_url: {
    type: DataTypes.STRING(255),
  },
}, {
  tableName: 'minutes',
  timestamps: false,
});

Minute.belongsTo(Meeting, { foreignKey: 'meeting_id' });
Minute.belongsTo(User, { foreignKey: 'created_by' });

module.exports = Minute;