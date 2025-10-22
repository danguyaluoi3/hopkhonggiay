const Comment = require('../models/Comment');

exports.addComment = async (req, res) => {
  const { meeting_id, user_id, content, position } = req.body;
  try {
    const comment = await Comment.create({ meeting_id, user_id, content, position });
    res.json({ message: 'Gửi ý kiến thành công!', comment });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi gửi ý kiến.' });
  }
};

exports.getMeetingComments = async (req, res) => {
  const { meeting_id } = req.params;
  try {
    const comments = await Comment.findAll({ where: { meeting_id, status: 'visible' } });
    res.json({ comments });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi lấy ý kiến.' });
  }
};