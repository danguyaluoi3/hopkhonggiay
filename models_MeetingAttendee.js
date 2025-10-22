const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const Meeting = require('./Meeting');

const MeetingAttendee = sequelize.define('MeetingAttendee', {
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
  invited: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  attendance_status: {
    type: DataTypes.ENUM('confirmed', 'absent', 'pending'),
    defaultValue: 'pending',
  },
  receive_invite_at: {
    type: DataTypes.DATE,
  },
  join_time: {
    type: DataTypes.DATE,
  },
}, {
  tableName: 'meeting_attendees',
  timestamps: false,
});

MeetingAttendee.belongsTo(Meeting, { foreignKey: 'meeting_id' });
MeetingAttendee.belongsTo(User, { foreignKey: 'user_id' });

module.exports = MeetingAttendee;