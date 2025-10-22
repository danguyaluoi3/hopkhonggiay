import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Box, Typography, RadioGroup, FormControlLabel, Radio, Button, TextField } from '@mui/material';

export default function MeetingVote() {
  const { id } = useParams();
  const [voteType, setVoteType] = useState('agree');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');

  const handleVote = async () => {
    const token = localStorage.getItem('token');
    try {
      await axios.post(
        'http://localhost:4000/api/votes',
        {
          meeting_id: id,
          user_id: 1, // Lấy từ token, demo cứng
          vote_type: voteType,
          content: voteType === 'other' ? content : null
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMsg('Biểu quyết thành công!');
    } catch (err) {
      setMsg('Lỗi biểu quyết');
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" color="error" gutterBottom>Biểu quyết cuộc họp</Typography>
      <RadioGroup value={voteType} onChange={e => setVoteType(e.target.value)}>
        <FormControlLabel value="agree" control={<Radio color="success" />} label="Tán thành" />
        <FormControlLabel value="disagree" control={<Radio color="error" />} label="Không tán thành" />
        <FormControlLabel value="other" control={<Radio color="warning" />} label="Ý kiến khác" />
      </RadioGroup>
      {voteType === 'other' && (
        <TextField
          label="Nội dung ý kiến"
          fullWidth
          multiline
          rows={3}
          sx={{ my: 2 }}
          value={content}
          onChange={e => setContent(e.target.value)}
        />
      )}
      <Button variant="contained" color="error" onClick={handleVote}>Gửi biểu quyết</Button>
      {msg && <Typography sx={{ mt: 2 }} color="success">{msg}</Typography>}
    </Box>
  );
}