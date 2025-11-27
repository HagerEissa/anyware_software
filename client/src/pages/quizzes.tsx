
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store/store";
import { Box, CircularProgress } from "@mui/material";
import { fetchQuizzes } from "../redux/store/slices/quizSlice";
import QuizCard from "../components/QuizCard";

const Quizzes: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading } = useSelector((s: RootState) => s.quizzes);

  useEffect(() => {
    dispatch(fetchQuizzes({ page:1, pageSize:10 }));
  }, []);
  if (loading) return <CircularProgress />;

  return (
    <Box>
      {items.map(a => (
  <QuizCard key={a._id} quiz={a} />
))}
    </Box>
  );
};

export default Quizzes;
