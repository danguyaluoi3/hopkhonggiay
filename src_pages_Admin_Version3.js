import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Typography, Table, TableHead, TableRow, TableCell, TableBody, Button } from '@mui/material';

export default function Admin() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Giả sử có API /api/users
    const fetchUsers = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:4000/api/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data.users);
    };
    fetchUsers();
  }, []);

  // Thêm các hàm tạo, xóa, phân quyền nếu cần

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" color="error">Quản lý tài khoản</Typography>
      <Table sx={{ mt: 2 }}>
        <TableHead>
          <TableRow>
            <TableCell>Tên đăng nhập</TableCell>
            <TableCell>Họ tên</TableCell>
            <TableCell>Chức vụ</TableCell>
            <TableCell>Quyền hạn</TableCell>
            <TableCell>Trạng thái</TableCell>
            <TableCell>Hành động</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {users.map(u => (
            <TableRow key={u.id}>
              <TableCell>{u.username}</TableCell>
              <TableCell>{u.full_name}</TableCell>
              <TableCell>{u.position}</TableCell>
              <TableCell>{u.role_id}</TableCell>
              <TableCell>{u.status}</TableCell>
              <TableCell>
                <Button color="warning" variant="outlined" size="small" sx={{ mr: 1 }}>Phân quyền</Button>
                <Button color="error" variant="outlined" size="small">Xóa</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* Thêm chức năng tạo user, chỉnh sửa */}
    </Box>
  );
}