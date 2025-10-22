const Vote = require('../models/Vote');

exports.createVote = async (req, res) => {
  const { meeting_id, user_id, vote_type, content } = req.body;
  try {
    const vote = await Vote.create({ meeting_id, user_id, vote_type, content });
    res.json({ message: 'Biểu quyết thành công!', vote });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi biểu quyết.' });
  }
};

// Lấy kết quả biểu quyết của một cuộc họp
exports.getMeetingVotes = async (req, res) => {
  const { meeting_id } = req.params;
  try {
    const votes = await Vote.findAll({ where: { meeting_id } });
    res.json({ votes });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi lấy biểu quyết.' });
  }
};