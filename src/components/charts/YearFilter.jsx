// import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CheckIcon from "@mui/icons-material/Check";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";

export default function YearFilter({ getFilterYear }) {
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
    if (getFilterYear && year) {
      getFilterYear(year);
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
          startIcon={<CheckIcon sx={{ fontSize: "1rem !important" }} />}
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
              sx={{
                fontWeight: year === selectedYear ? 600 : 400,
                color: year === selectedYear ? "#3B82F6" : "#1F2937",
                display: "flex",
                justifyContent: "space-between",
                gap: "24px",
              }}
            >
              {year}
              {year === selectedYear && (
                <CheckIcon sx={{ fontSize: "0.9rem" }} />
              )}
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </div>
  );
}
