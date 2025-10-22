const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Meeting = require('./Meeting');
const User = require('./User');

const MeetingDocument = sequelize.define('MeetingDocument', {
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
  document_type: {
    type: DataTypes.STRING(50),
  },
  file_url: {
    type: DataTypes.STRING(255),
  },
  uploaded_by: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    }
  },
  uploaded_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'meeting_documents',
  timestamps: false,
});

MeetingDocument.belongsTo(Meeting, { foreignKey: 'meeting_id' });
MeetingDocument.belongsTo(User, { foreignKey: 'uploaded_by' });

module.exports = MeetingDocument;