import React, { useEffect } from "react";
import Grid from "@mui/material/Grid";
import { Box, CircularProgress, Paper, Typography } from "@mui/material";
import AnnouncementCard from "../components/AnnouncementCard";
import QuizCard from "../components/QuizCard";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store/store";
import { fetchAnnouncements } from "../redux/store/slices/announcementSlice";
import { fetchQuizzes } from "../redux/store/slices/quizSlice";

const Dashboard: React.FC = () => {
      const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((s: RootState) => s.announcements);
  const { items: quizzes, loading: quizzesLoading } = useSelector((s: RootState) => s.quizzes);


useEffect(() => {
  dispatch(fetchAnnouncements({ page:1, pageSize:10 ,semester: "Fall 2025"}));
  dispatch(fetchQuizzes({ page:1, pageSize:10,semester: "Fall 2025" }));
}, [dispatch]);
    if (loading) return <CircularProgress />;
  
  return (
    <Grid container spacing={2}>
      
      <Grid size={{ xs: 12 }}>
        <Paper sx={{ p:2 }}>
          <Typography variant="h5">EXAMS TIME</Typography>
          <Typography variant="body2">Some hero banner content...</Typography>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 8 }}>
        <Paper sx={{ p:2 }}>
          <Typography variant="h6">Announcements</Typography>
            <Box sx={{ mt:2 }}>
            {items.map(a => (
                <AnnouncementCard key={a._id} {...a} />
            ))}
            </Box>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 4 }}>
        <Paper sx={{ p:2 }}>
            <Typography variant="h6">What's due</Typography>
            {quizzesLoading ? (
                <CircularProgress size={24} />
            ) : (
                quizzes.map(q => <QuizCard key={q._id} quiz={q} />)
            )}
        </Paper>

      </Grid>

    </Grid>
  );
};

export default Dashboard;
