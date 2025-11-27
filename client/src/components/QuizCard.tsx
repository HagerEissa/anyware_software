import React from "react";
import {  type Quiz } from "../redux/store/slices/quizSlice";
import { Box, Typography, Button } from "@mui/material";


const QuizCard: React.FC<{ quiz: Quiz }> = ({ quiz }) => {
    
    return(
     
  <Box sx={{ mb:2 }}>
    <Typography variant="subtitle1">{quiz.title}</Typography>
    <Typography variant="subtitle2">{quiz.semester}</Typography>
    <Typography variant="body2" color="text.secondary">
        
      Course: {quiz.course || "N/A"}
    </Typography>
    <Button size="small" sx={{ mt:1 }} variant="outlined">Start Quiz</Button>
  </Box>
);}

export default QuizCard;
