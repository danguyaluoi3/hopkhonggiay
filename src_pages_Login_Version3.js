import React, { useState } from 'react';
import axios from 'axios';
import { Box, Button, TextField, Typography, Paper } from '@mui/material';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:4000/api/login', { username, password });
      // Lưu token và chuyển hướng
      localStorage.setItem('token', res.data.token);
      window.location.href = '/';
    } catch (err) {
      setMsg(err.response?.data?.message || 'Lỗi đăng nhập');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 10 }}>
      <Paper sx={{ p: 4, minWidth: 300 }}>
        <img src="/assets/logo.png" alt="Logo Đảng" style={{ width: 60, marginBottom: 16 }} />
        <Typography variant="h5" color="error" fontWeight="bold">
          Họp không giấy – Đảng ủy xã A Lưới 3
        </Typography>
        <TextField
          label="Tên đăng nhập"
          fullWidth
          margin="normal"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />
        <TextField
          label="Mật khẩu"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {msg && <Typography color="error">{msg}</Typography>}
        <Button variant="contained" color="error" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
          Đăng nhập
        </Button>
      </Paper>
    </Box>
  );
}