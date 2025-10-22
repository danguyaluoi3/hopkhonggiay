import React from 'react';
import { Snackbar, Alert } from '@mui/material';

export default function NotifySnackbar({ open, onClose, message, severity = 'success' }) {
  return (
    <Snackbar open={open} autoHideDuration={3000} onClose={onClose}>
      <Alert onClose={onClose} severity={severity} sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
}