import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Box, Typography, Chip, Button, Paper, List, ListItem, ListItemText, Divider } from '@mui/material';

export default function MeetingDetailFull() {
  const { id } = useParams();
  const [meeting, setMeeting] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [minutes, setMinutes] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const fetchMeeting = async () => {
      const res = await axios.get(`http://localhost:4000/api/search/meetings?meeting_id=${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMeeting(res.data.meetings?.[0]);
    };

    const fetchDocuments = async () => {
      const res = await axios.get(`http://localhost:4000/api/search/documents?meeting_id=${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDocuments(res.data.documents || []);
    };

    const fetchMinutes = async () => {
      const res = await axios.get(`http://localhost:4000/api/minutes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMinutes(res.data.minute);
    };

    fetchMeeting();
    fetchDocuments();
    fetchMinutes();
  }, [id]);

  if (!meeting) return <Typography>Đang tải...</Typography>;

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 900, mx: 'auto' }}>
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

      {/* Tài liệu cuộc họp */}
      <Divider sx={{ my: 3 }} />
      <Typography variant="h6" color="error">Tài liệu cuộc họp</Typography>
      <List>
        {documents.length === 0 && <Typography>Chưa có tài liệu nào.</Typography>}
        {documents.map(doc => (
          <ListItem key={doc.id}>
            <ListItemText
              primary={doc.document_type}
              secondary={
                <>
                  {doc.file_url &&
                    <Button
                      variant="outlined"
                      color="primary"
                      href={doc.file_url}
                      target="_blank"
                      sx={{ mt: 1 }}
                    >
                      Tải về
                    </Button>
                  }
                </>
              }
            />
          </ListItem>
        ))}
      </List>
      <Button variant="contained" color="error" sx={{ my: 2 }} component={Link} to={`/meeting/${id}/upload-document`}>
        Tải lên tài liệu mới
      </Button>

      {/* Biên bản cuộc họp */}
      <Divider sx={{ my: 3 }} />
      <Typography variant="h6" color="error">Biên bản cuộc họp</Typography>
      {minutes ? (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="body1">{minutes.content}</Typography>
          <Typography variant="caption" color="text.secondary">
            Người tổng hợp: {minutes.created_by} – {new Date(minutes.created_at).toLocaleString()}
          </Typography>
          {minutes.file_url &&
            <Button
              variant="outlined"
              color="primary"
              href={minutes.file_url}
              target="_blank"
              sx={{ mt: 2 }}
            >
              Tải về file PDF/Word
            </Button>
          }
        </Paper>
      ) : (
        <Typography>Chưa có biên bản cuộc họp.</Typography>
      )}
      <Button variant="contained" color="error" sx={{ my: 2 }} component={Link} to={`/meeting/${id}/minutes`}>
        Tạo/cập nhật biên bản
      </Button>

      {/* Các chức năng khác: Biểu quyết, Ý kiến/Góp ý */}
      <Divider sx={{ my: 3 }} />
      <Button variant="contained" color="error" sx={{ mr: 2 }} component={Link} to={`/meeting/${id}/vote`}>
        Biểu quyết
      </Button>
      <Button variant="outlined" color="error" component={Link} to={`/meeting/${id}/comment`}>
        Ý kiến/Góp ý
      </Button>
    </Box>
  );
}