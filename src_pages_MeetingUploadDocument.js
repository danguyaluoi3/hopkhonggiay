import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Box, Typography, Button, TextField, MenuItem, Alert } from '@mui/material';

const documentTypes = [
  { value: 'giay-moi', label: 'Giấy mời' },
  { value: 'chuong-trinh', label: 'Chương trình làm việc' },
  { value: 'bao-cao', label: 'Báo cáo' },
  { value: 'du-thao-nghi-quyet', label: 'Dự thảo nghị quyết' },
  { value: 'phu-luc', label: 'Phụ lục' }
];

export default function MeetingUploadDocument() {
  const { id } = useParams();
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState('');
  const [msg, setMsg] = useState('');

  const handleUpload = async () => {
    if (!file || !docType) {
      setMsg('Vui lòng chọn loại tài liệu và file!');
      return;
    }
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('file', file);
    formData.append('meeting_id', id);
    formData.append('document_type', docType);
    formData.append('uploaded_by', 1); // demo, thực tế lấy từ token

    try {
      await axios.post('http://localhost:4000/api/documents/upload', formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' }
      });
      setMsg('Tải lên thành công!');
      setFile(null);
      setDocType('');
    } catch (err) {
      setMsg('Lỗi upload!');
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h5" color="error" gutterBottom>
        Tải lên tài liệu cuộc họp
      </Typography>
      <TextField
        select
        label="Loại tài liệu"
        value={docType}
        onChange={e => setDocType(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      >
        {documentTypes.map(option => (
          <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
        ))}
      </TextField>
      <Button variant="contained" component="label" color="primary" sx={{ mb: 2 }}>
        Chọn file (PDF/Word)
        <input hidden type="file" accept=".pdf,.doc,.docx" onChange={e => setFile(e.target.files[0])} />
      </Button>
      {file && <Typography>Đã chọn: {file.name}</Typography>}
      <Button variant="contained" color="error" fullWidth sx={{ mt: 2 }} onClick={handleUpload}>
        Tải lên
      </Button>
      {msg && <Alert severity="info" sx={{ mt: 2 }}>{msg}</Alert>}
    </Box>
  );
}