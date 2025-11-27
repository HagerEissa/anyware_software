import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store/store";
import AnnouncementCard from "../components/AnnouncementCard";
import { Box, CircularProgress } from "@mui/material";
import { fetchAnnouncements } from "../redux/store/slices/announcementSlice";

const AnnouncementsPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((s: RootState) => s.announcements);

  useEffect(() => {
    dispatch(fetchAnnouncements({ page:1, pageSize:10 }));
  }, []);
  if (loading) return <CircularProgress />;

  return (
    <Box>
      {items.map(a => (
        <AnnouncementCard key={a._id} {...a} />
      ))}
    </Box>
  );
};

export default AnnouncementsPage;
