const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Role = require('./Role');
const Meeting = require('./Meeting');

const Notification = sequelize.define('Notification', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING(255),
  },
  content: {
    type: DataTypes.TEXT,
  },
  user_id: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  target_role: {
    type: DataTypes.INTEGER,
    references: {
      model: Role,
      key: 'id',
    }
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  meeting_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Meeting,
      key: 'id',
    }
  },
}, {
  tableName: 'notifications',
  timestamps: false,
});

Notification.belongsTo(User, { foreignKey: 'user_id' });
Notification.belongsTo(Role, { foreignKey: 'target_role' });
Notification.belongsTo(Meeting, { foreignKey: 'meeting_id' });

module.exports = Notification;