import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import EventIcon from '@mui/icons-material/Event';
import HowToVoteIcon from '@mui/icons-material/HowToVote';
import DescriptionIcon from '@mui/icons-material/Description';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

const menu = [
  { text: 'Trang chủ', icon: <HomeIcon />, link: '/' },
  { text: 'Cuộc họp của tôi', icon: <EventIcon />, link: '/my-meetings' },
  { text: 'Tạo cuộc họp', icon: <EventIcon />, link: '/create-meeting' },
  { text: 'Biểu quyết', icon: <HowToVoteIcon />, link: '/votes' },
  { text: 'Biên bản – Tài liệu', icon: <DescriptionIcon />, link: '/documents' },
  { text: 'Quản lý tài khoản', icon: <AdminPanelSettingsIcon />, link: '/admin', admin: true },
];

export default function Sidebar({ isAdmin }) {
  return (
    <Drawer variant="permanent" anchor="left">
      <img src="/assets/logo.png" alt="Logo Đảng" style={{ width: 48, margin: 16 }} />
      <List>
        {menu.map((item, idx) =>
          (!item.admin || isAdmin) && (
            <ListItem button key={idx} component="a" href={item.link}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          )
        )}
      </List>
    </Drawer>
  );
}