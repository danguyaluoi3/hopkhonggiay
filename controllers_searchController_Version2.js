const Meeting = require('../models/Meeting');
const MeetingDocument = require('../models/MeetingDocument');
const Minute = require('../models/Minute');
const { Op } = require('sequelize');

// Tìm kiếm cuộc họp theo tên, thời gian, nội dung, chủ trì
exports.searchMeetings = async (req, res) => {
  const { keyword, from, to, host_id } = req.query;
  let where = {};
  if (keyword) where.title = { [Op.like]: `%${keyword}%` };
  if (from && to) where.start_time = { [Op.between]: [from, to] };
  if (host_id) where.host_id = host_id;

  try {
    const meetings = await Meeting.findAll({ where });
    res.json({ meetings });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tìm kiếm cuộc họp.' });
  }
};

// Tìm kiếm tài liệu, biên bản theo loại, thời gian
exports.searchDocuments = async (req, res) => {
  const { meeting_id, document_type } = req.query;
  let where = {};
  if (meeting_id) where.meeting_id = meeting_id;
  if (document_type) where.document_type = document_type;

  try {
    const documents = await MeetingDocument.findAll({ where });
    res.json({ documents });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tìm kiếm tài liệu.' });
  }
};

exports.searchMinutes = async (req, res) => {
  const { meeting_id } = req.query;
  try {
    const minutes = await Minute.findAll({ where: { meeting_id } });
    res.json({ minutes });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tìm kiếm biên bản.' });
  }
};