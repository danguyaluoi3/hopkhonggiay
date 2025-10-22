const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Meeting = sequelize.define('Meeting', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  start_time: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  end_time: {
    type: DataTypes.DATE,
  },
  location: {
    type: DataTypes.STRING(255),
  },
  host_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  created_by: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  status: {
    type: DataTypes.ENUM('upcoming', 'ongoing', 'finished'),
    defaultValue: 'upcoming',
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'meetings',
  timestamps: false,
});

Meeting.belongsTo(User, { foreignKey: 'host_id', as: 'host' });
Meeting.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

module.exports = Meeting;