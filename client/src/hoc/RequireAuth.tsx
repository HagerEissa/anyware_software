import React, { type JSX } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store/store";
import { Navigate } from "react-router-dom";

const RequireAuth: React.FC<{ children: JSX.Element }> = ({ children }) => {
  const isLoggedIn = useSelector((s: RootState) => s.auth.isLoggedIn);
  return isLoggedIn ? children : <Navigate to="/" replace />;
};

export default RequireAuth;
