const Minute = require('../models/Minute');

exports.createMinute = async (req, res) => {
  const { meeting_id, content, created_by, file_url } = req.body;
  try {
    const minute = await Minute.create({ meeting_id, content, created_by, file_url });
    res.json({ message: 'Tạo biên bản thành công!', minute });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tạo biên bản.' });
  }
};

exports.getMeetingMinute = async (req, res) => {
  const { meeting_id } = req.params;
  try {
    const minute = await Minute.findOne({ where: { meeting_id } });
    res.json({ minute });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi lấy biên bản.' });
  }
};