import React from "react";
import { Box, Avatar, Typography } from "@mui/material";
import type { Announcement } from "../redux/store/slices/announcementSlice";

const AnnouncementCard: React.FC<Announcement> = ({ title, body, author, createdAt ,semester}) => (
  <Box sx={{ display:'flex', gap:2, py:1, borderBottom:'1px solid #eee' }}>
    <Avatar>{author?.slice(0,2).toUpperCase()}</Avatar>

    <Box>
        <Typography variant="subtitle1">{author || "Unknown"}</Typography>
      <Typography variant="subtitle2">{semester || "Unknown"}</Typography>
      <Typography variant="body1" fontWeight={600}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{body}</Typography>
      <Typography variant="caption" color="text.disabled">
        {createdAt ? new Date(createdAt).toLocaleDateString() : ""}
      </Typography>
    </Box>
  </Box>
);

export default AnnouncementCard;
