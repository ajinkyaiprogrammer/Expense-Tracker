// import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckIcon from "@mui/icons-material/Check";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import "./Filter.css";
import { useState } from "react";

export default function Filter({ data }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedYear, setSelectedYear] = useState("ALL");

  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (year) => {
    if (year && typeof year === "string") {
      setSelectedYear(year);
    }
    if (data && year) {
      data(year);
    }
    setAnchorEl(null);
  };

  const yearsList = ["ALL", "2026", "2025", "2024", "2023", "2022", "2021"];

  return (
    <div>
      <Box>
        <Button
          id="year-select-button"
          aria-controls={open ? "year-select-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          variant="contained"
          disableElevation
          onClick={handleClick}
          endIcon={<KeyboardArrowDownIcon />}
          startIcon={<CheckIcon className="btn-start-icon" />}
          className="filter-dropdown-btn"
        >
          {selectedYear ? `Filter By Year: ${selectedYear}` : "Filter By Year"}
        </Button>

        <Menu
          id="year-select-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={() => handleClose(null)}
          slotProps={{
            paper: {
              style: {
                // get the button's exact default width
                width: anchorEl ? anchorEl.clientWidth : undefined,
              },
            },
            list: {
              "aria-labelledby": "year-select-button",
            },
          }}
          className="year-menu"
        >
          {yearsList.map((year) => (
            <MenuItem
              key={year}
              onClick={() => handleClose(year)}
              selected={year === selectedYear}
              className={`menu-item-option ${year === selectedYear ? "is-selected" : ""}`}
            >
              {year}
              {year === selectedYear && (
                <CheckIcon className="item-check-icon" />
              )}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </div>
  );
}
