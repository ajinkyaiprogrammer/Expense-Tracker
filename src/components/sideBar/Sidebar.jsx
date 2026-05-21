// import * as React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import LogoutIcon from "@mui/icons-material/Logout";
// Import the external CSS file
import "./Sidebar.css";
// import Form from "../form/Form";

// Icons
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import PieChartOutlineIcon from "@mui/icons-material/PieChartOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import { Button } from "@mui/material";

export default function Sidebar({ onLogout }) {
  const [activeItem, setActiveItem] = useState("Dashboard");

  const menuItems = [
    { text: "Dashboard", icon: <HomeOutlinedIcon /> },
    { text: "Transactions", icon: <CompareArrowsIcon /> },
    { text: "Budget", icon: <PieChartOutlineIcon /> },
    { text: "Settings", icon: <SettingsOutlinedIcon /> },
  ];

  return (
    <Drawer variant="permanent" className="sidebar-drawer">
      {/* Top Section: Logo and Title */}
      <Box className="logo-container">
        <Box className="logo-header">
          <TrendingUpIcon
            sx={{ color: "#3B82F6", fontSize: 32, transform: "rotate(15deg)" }}
          />
          <Typography variant="h5" className="brand-title">
            SpendWise
          </Typography>
        </Box>
        <Typography variant="caption" className="brand-subtitle">
          Financial Freedom
        </Typography>
      </Box>

      {/* Middle Section: Navigation List */}
      <List className="nav-list">
        {menuItems.map((item) => {
          const isActive = activeItem === item.text;
          return (
            <ListItem key={item.text} disablePadding className="nav-item">
              <ListItemButton
                onClick={() => setActiveItem(item.text)}
                className={`nav-button ${isActive ? "active" : ""}`}
              >
                <ListItemIcon className="nav-icon">{item.icon}</ListItemIcon>

                <ListItemText
                  primary={item.text}
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: isActive ? 600 : 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box className="sidebar-footer-form">
        {/* <Form onFormData={onFormSubmit} /> */}
        <Button
          variant="contained"
          startIcon={<LogoutIcon />}
          className="card-logout-btn"
          onClick={onLogout}
        >
          Logout
        </Button>
      </Box>
    </Drawer>
  );
}
