import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/store/slices/authSlice";
import type { RootState } from "../redux/store/store";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleClick = () => {
    dispatch(login());
    navigate("/dashboard"); 
  };

  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  console.log("isLoggedIn:",isLoggedIn);
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        flexDirection: "column",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Welcome to Student Portal
      </Typography>
      <Typography variant="body1" sx={{ mb: 2 }}>
        Click below to enter dashboard (no username/password required)
      </Typography>
      <Button variant="contained" onClick={handleClick}>
        Login
      </Button>
    </Box>
  );
};

export default Home;
