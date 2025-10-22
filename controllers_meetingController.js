const Meeting = require('../models/Meeting');

exports.createMeeting = async (req, res) => {
  const { title, description, start_time, end_time, location, host_id, created_by } = req.body;
  try {
    const meeting = await Meeting.create({ title, description, start_time, end_time, location, host_id, created_by });
    res.json({ message: 'Tạo cuộc họp thành công!', meeting });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tạo cuộc họp.' });
  }
};