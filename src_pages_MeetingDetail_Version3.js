import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Box, Typography, Chip, Button, Paper } from '@mui/material';

export default function MeetingDetail() {
  const { id } = useParams();
  const [meeting, setMeeting] = useState(null);

  useEffect(() => {
    const fetchMeeting = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:4000/api/search/meetings?meeting_id=${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMeeting(res.data.meetings?.[0]);
    };
    fetchMeeting();
  }, [id]);

  if (!meeting) return <Typography>Đang tải...</Typography>;

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" color="error">{meeting.title}</Typography>
      <Typography>Thời gian: {new Date(meeting.start_time).toLocaleString()}</Typography>
      <Typography>Địa điểm: {meeting.location}</Typography>
      <Typography>Chủ trì: {meeting.host_id}</Typography>
      <Typography sx={{ mt: 2 }}>{meeting.description}</Typography>
      <Chip
        label={
          meeting.status === 'upcoming'
            ? 'Sắp diễn ra'
            : meeting.status === 'ongoing'
            ? 'Đang họp'
            : 'Đã kết thúc'
        }
        color={meeting.status === 'upcoming' ? 'warning' : meeting.status === 'ongoing' ? 'success' : 'default'}
        sx={{ mt: 2 }}
      />

      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="error" href={`/meeting/${id}/vote`} sx={{ mr: 2 }}>
          Biểu quyết
        </Button>
        <Button variant="outlined" color="error" href={`/meeting/${id}/comment`}>
          Ý kiến/Góp ý
        </Button>
      </Box>
      {/* Hiển thị tài liệu, biên bản, đăng ký phát biểu... nếu cần */}
    </Box>
  );
}