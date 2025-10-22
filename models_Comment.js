const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Meeting = require('./Meeting');
const User = require('./User');

const Comment = sequelize.define('Comment', {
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
  content: {
    type: DataTypes.TEXT,
  },
  time: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  position: {
    type: DataTypes.STRING(50),
  },
  status: {
    type: DataTypes.ENUM('visible', 'hidden'),
    defaultValue: 'visible',
  },
}, {
  tableName: 'comments',
  timestamps: false,
});

Comment.belongsTo(Meeting, { foreignKey: 'meeting_id' });
Comment.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Comment;