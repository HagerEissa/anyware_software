import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  alpha,
  styled,
  InputBase,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/store/slices/authSlice";
import LogoutIcon from "@mui/icons-material/Logout";
import { useTranslation } from "react-i18next";
import { fetchQuizzes } from "../redux/store/slices/quizSlice";
import { fetchAnnouncements } from "../redux/store/slices/announcementSlice";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
  [theme.breakpoints.down("sm")]: {
    display: "none", // يخفي البحث على الموبايل
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const Navbar: React.FC= () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogout = () => {
    if (confirm(t("logout_confirm"))) {
      dispatch(logout());
      navigate("/");
    }
  };
  const [searchTerm, setSearchTerm] = React.useState("");
  React.useEffect(() => {
  const delay = setTimeout(() => {
    dispatch<any>(fetchQuizzes({ page:1, pageSize:10, searchTerm ,semester: "Fall 2025"}));
    dispatch<any>(fetchAnnouncements({ page:1, pageSize:10, searchTerm ,semester: "Fall 2025"}));
  }, 400);

  return () => clearTimeout(delay);
}, [searchTerm]);

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ mb: 2 }}>
      <Toolbar>
        {i18n.language == "en" && (
          <Button variant="outlined" onClick={() => i18n.changeLanguage("ar")}>
            AR
          </Button>
        )}
        {i18n.language == "ar" && (
          <Button variant="outlined" onClick={() => i18n.changeLanguage("en")}>
            EN
          </Button>
        )}

        {/* <IconButton edge="end" onClick={onMenuClick} aria-label="menu">
          <MenuIcon />
        </IconButton> */}
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, fontSize: { xs: "1rem", sm: "1.25rem" } }}
        >
          {t("welcome_user")}
        </Typography>
        <Box
          component="div"
          sx={{ display: "flex", alignItems: "center", gap: 2 }}
        >
          {" "}
          {/* placeholders for icons */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                inputProps={{ "aria-label": "search" }}
            />
          </Search>
          <IconButton size="large" color="inherit" onClick={handleLogout}>
            <LogoutIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
