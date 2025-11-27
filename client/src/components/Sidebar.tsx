import React from "react";
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Box, useTheme } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import EventNoteIcon from "@mui/icons-material/EventNote";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import QuizIcon from '@mui/icons-material/Quiz';
import { Link as RouterLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const navItems = [
  { text: "dashboard", icon: <DashboardIcon />, to: "/dashboard" },
  { text: "schedule", icon: <EventNoteIcon />, to: "/dashboard" },
  { text: "courses", icon: <MenuBookIcon />, to: "/dashboard" },
  { text: "performance", icon: <NotificationsIcon />, to: "/dashboard" },
  { text: "announcement", icon: <AnnouncementIcon />, to: "/dashboard/announcements" },
  { text: "quiz", icon:<QuizIcon></QuizIcon> , to: "/dashboard/quizzes" },
];

const Sidebar: React.FC=() => {
  const theme = useTheme();
  const { t, i18n } = useTranslation();

  return (
    <Drawer variant="permanent" sx={{
      width: 240,
      flexShrink: 0,
      [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box', background: theme.palette.primary.main, color: '#fff' }
    }}>
      <Box sx={{ mt: 2, px: 2 }}>
        <Box sx={{ fontWeight: 'bold', mb: 3 }}>Coligo</Box>
        <List>
          {navItems.map((item) => (
            <ListItemButton
              key={item.text}
              component={RouterLink}
              to={item.to}
              sx={{
                color: '#fff',
                mb: 1,
                borderRadius: 1,
                "&:hover": {
                  backgroundColor: "#fff",
                  color: theme.palette.primary.main,
                  "& .MuiListItemIcon-root": { color: theme.palette.primary.main }
                }
              }}
            >
              <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={t(item.text)} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
