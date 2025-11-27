// src/pages/NotFound.tsx
import React from "react";
import { Typography, Box } from "@mui/material";

const NotFound: React.FC = () => {
  return (
    <Box sx={{ textAlign: "center", mt: 10 }}>
      <Typography variant="h3">404</Typography>
      <Typography variant="h5">Page Not Found</Typography>
    </Box>
  );
};

export default NotFound;
