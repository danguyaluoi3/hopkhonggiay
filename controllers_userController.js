const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.createUser = async (req, res) => {
  // Chỉ Admin mới được gọi API này, cần middleware kiểm tra quyền!
  const { username, password, full_name, email, phone, position, role_id } = req.body;
  try {
    const password_hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password_hash, full_name, email, phone, position, role_id });
    res.json({ message: 'Tạo tài khoản thành công!', user });
  } catch (err) {
    res.status(500).json({ message: 'Lỗi tạo tài khoản.' });
  }
};