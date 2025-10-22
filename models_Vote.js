const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Meeting = require('./Meeting');
const User = require('./User');

const Vote = sequelize.define('Vote', {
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
  user_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  vote_type: {
    type: DataTypes.ENUM('agree', 'disagree', 'other'),
    allowNull: false,
  },
  content: {
    type: DataTypes.STRING(255),
  },
  time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'votes',
  timestamps: false,
});

Vote.belongsTo(Meeting, { foreignKey: 'meeting_id' });
Vote.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Vote;