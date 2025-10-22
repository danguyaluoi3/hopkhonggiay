const MeetingDocument = require('../models/MeetingDocument');

exports.uploadDocument = async (req, res) => {
  // File đã được lưu ở req.file
  const { meeting_id, document_type, uploaded_by } = req.body;
  const file_url = req.file.path; // hoặc req.file.filename nếu có cấu hình
  try {
    const document = await MeetingDocument.create({ meeting_id, document_type, file_url, uploaded_by });
    res.json({ message: 'Tải lên tài liệu thành công!', document });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi upload.' });
  }
};