import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Typography, Paper, Chip, List, ListItem, ListItemText, ListItemSecondaryAction, Button } from '@mui/material';

const statusColor = {
  upcoming: 'warning',
  ongoing: 'success',
  finished: 'default'
};

export default function Home() {
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    const fetchMeetings = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:4000/api/search/meetings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMeetings(res.data.meetings);
    };
    fetchMeetings();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" color="error" gutterBottom>
        Danh sách cuộc họp
      </Typography>
      <List>
        {meetings.map(meeting => (
          <Paper key={meeting.id} sx={{ mb: 2, p: 2 }}>
            <ListItem>
              <ListItemText
                primary={meeting.title}
                secondary={
                  <>
                    Thời gian: {new Date(meeting.start_time).toLocaleString()} <br />
                    Địa điểm: {meeting.location}
                  </>
                }
              />
              <Chip
                label={
                  meeting.status === 'upcoming'
                    ? 'Sắp diễn ra'
                    : meeting.status === 'ongoing'
                    ? 'Đang họp'
                    : 'Đã kết thúc'
                }
                color={statusColor[meeting.status]}
                sx={{ mr: 2 }}
              />
              <ListItemSecondaryAction>
                <Button
                  variant="outlined"
                  color="error"
                  href={`/meeting/${meeting.id}`}
                >
                  Xem chi tiết
                </Button>
              </ListItemSecondaryAction>
            </ListItem>
          </Paper>
        ))}
      </List>
    </Box>
  );
}