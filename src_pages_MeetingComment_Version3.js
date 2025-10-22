import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Box, Typography, TextField, Button } from '@mui/material';

export default function MeetingComment() {
  const { id } = useParams();
  const [content, setContent] = useState('');
  const [position, setPosition] = useState('');
  const [msg, setMsg] = useState('');

  const handleComment = async () => {
    const token = localStorage.getItem('token');
    try {
      await axios.post(
        'http://localhost:4000/api/comments',
        {
          meeting_id: id,
          user_id: 1, // Lấy từ token
          content,
          position
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg('Gửi ý kiến thành công!');
      setContent('');
      setPosition('');
    } catch (err) {
      setMsg('Lỗi gửi ý kiến');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" color="error">Nhập ý kiến/Góp ý cuộc họp</Typography>
      <TextField
        label="Chức vụ"
        fullWidth
        sx={{ mt: 2 }}
        value={position}
        onChange={e => setPosition(e.target.value)}
      />
      <TextField
        label="Nội dung ý kiến"
        fullWidth
        multiline
        rows={4}
        sx={{ mt: 2 }}
        value={content}
        onChange={e => setContent(e.target.value)}
      />
      <Button variant="contained" color="error" sx={{ mt: 2 }} onClick={handleComment}>
        Gửi ý kiến
      </Button>
      {msg && <Typography sx={{ mt: 2 }} color="success">{msg}</Typography>}
    </Box>
  );
}