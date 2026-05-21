// import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

// Icons
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlined";

// Stylesheet
import "./Header.css";
// import { useState } from "react";
// import logo from "../../assets/Photo - IP1708.jpeg";

export default function Header({ handleChange }) {
  function handleTextChange(e) {
    handleChange(e.target.value);
    // console.log(e.target.value);
  }
  return (
    <AppBar className="app-header">
      <Toolbar className="header-toolbar">
        {/* Title */}
        <Box>
          <Typography variant="h5" className="header-title-text">
            Financial Overview
          </Typography>
        </Box>
        {/* Search bar element */}
        <Box className="header-search-container">
          <TextField
            fullWidth
            size="small"
            placeholder="Search transactions, reports..."
            className="search-input-field"
            onChange={handleTextChange}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#4F46E5" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
        {/* Right Actions & Profile Information*/}
        <Box className="header-actions-panel">
          {/* Icons */}
          <IconButton className="action-icon-btn">
            <NotificationsNoneOutlinedIcon sx={{ fontSize: 26 }} />
          </IconButton>
          <IconButton className="action-icon-btn">
            <HelpOutlineIcon sx={{ fontSize: 26 }} />
          </IconButton>
          {/* User Profile Info */}
          <Box className="profile-info-block">
            <Avatar
              alt="Ajinkya Anwade"
              src="https://i.pravatar.cc/150?img=33"
              className="user-avatar-frame"
            />
            <Box className="profile-text-wrapper">
              <Typography variant="body1" className="profile-user-name">
                Ajinkya Anwade
              </Typography>
              <Typography variant="caption" className="profile-user-rank">
                Premium Member
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
