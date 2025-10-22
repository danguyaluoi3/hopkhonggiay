import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Box, Typography, Button, Paper } from '@mui/material';

export default function MeetingMinutes() {
  const { id } = useParams();
  const [minutes, setMinutes] = useState(null);

  useEffect(() => {
    const fetchMinutes = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:4000/api/minutes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMinutes(res.data.minute);
    };
    fetchMinutes();
  }, [id]);

  if (!minutes) return <Typography>Đang tải...</Typography>;

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: 'auto' }}>
      <Typography variant="h5" color="error" gutterBottom>
        Biên bản cuộc họp
      </Typography>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="body1">{minutes.content}</Typography>
        <Typography variant="caption" color="text.secondary">
          Người tổng hợp: {minutes.created_by} – {new Date(minutes.created_at).toLocaleString()}
        </Typography>
      </Paper>
      {minutes.file_url &&
        <Button
          variant="outlined"
          color="primary"
          href={minutes.file_url}
          target="_blank"
        >
          Tải về file PDF/Word
        </Button>
      }
    </Box>
  );
}