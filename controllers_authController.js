const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ where: { username, status: 'active' } });
    if (!user) return res.status(401).json({ message: 'Tài khoản không tồn tại.' });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ message: 'Mật khẩu không đúng.' });

    const token = jwt.sign({ userId: user.id, role: user.role_id }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, user: { id: user.id, full_name: user.full_name, role_id: user.role_id, position: user.position } });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi hệ thống.' });
  }
};