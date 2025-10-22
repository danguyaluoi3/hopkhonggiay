import React, { useState } from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, IconButton, Toolbar, AppBar, Typography, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import EventIcon from '@mui/icons-material/Event';
import HowToVoteIcon from '@mui/icons-material/HowToVote';
import DescriptionIcon from '@mui/icons-material/Description';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const menu = [
  { text: 'Trang chủ', icon: <HomeIcon />, link: '/' },
  { text: 'Cuộc họp của tôi', icon: <EventIcon />, link: '/my-meetings' },
  { text: 'Tạo cuộc họp', icon: <EventIcon />, link: '/create-meeting' },
  { text: 'Biểu quyết', icon: <HowToVoteIcon />, link: '/votes' },
  { text: 'Biên bản – Tài liệu', icon: <DescriptionIcon />, link: '/documents' },
  { text: 'Quản lý tài khoản', icon: <AdminPanelSettingsIcon />, link: '/admin', admin: true },
];

export default function ResponsiveSidebar({ isAdmin }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [open, setOpen] = useState(false);

  const drawerContent = (
    <Box sx={{ bgcolor: '#fff', height: '100%' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
        <img src="/assets/logo.png" alt="Logo Đảng" style={{ width: 40, marginRight: 12 }} />
        <Typography variant="h6" color="error" fontWeight="bold">
          Họp không giấy
        </Typography>
      </Box>
      <List>
        {menu.map((item, idx) =>
          (!item.admin || isAdmin) && (
            <ListItem button key={idx} component="a" href={item.link}>
              <ListItemIcon sx={{ color: 'error.main' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          )
        )}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" sx={{ bgcolor: 'error.main', display: { xs: 'block', md: 'none' } }}>
        <Toolbar>
          <IconButton edge="start" color="inherit" aria-label="menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Họp không giấy – Đảng ủy xã A Lưới 3
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar cho desktop */}
      <Drawer
        variant={isMobile ? "temporary" : "permanent"}
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          width: 240,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: 240,
            boxSizing: 'border-box',
            bgcolor: '#fff',
            borderRight: '1px solid #e0e0e0',
            pt: { xs: 7, md: 0 },
          },
          display: { xs: open ? 'block' : 'none', md: 'block' }
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}