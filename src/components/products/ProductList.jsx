import * as React from "react";
import { useState } from "react";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography"; // Imported Typography for messaging

// Import the stylesheet
import "./ProductList.css";
import Filter from "../filter/Filter";
import DownloadFile from "./DownloadFile";

const columns = [
  { id: "date", label: "Date", minWidth: 120 },
  { id: "title", label: "Title", minWidth: 150 },
  { id: "description", label: "Description", minWidth: 250 },
  {
    id: "price",
    label: "Price",
    minWidth: 120,
    align: "right",
    format: (value) => `$${value.toFixed(2)}`,
  },
];

export default function ProductList({ rows }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [getYear, setYear] = useState("ALL");

  function onYearChange(year) {
    setYear(year);
    setPage(0); // Reset pagination page back to 0 when filter changes
  }

  const yearFilter = rows.filter((item) => {
    if (getYear === "ALL") return true;
    if (!item.date) return false;

    const year = new Date(item.date).getFullYear().toString();
    return getYear === year;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper className="table-paper-root" sx={{ width: "100%" }}>
      <TableContainer
        className="table-scroll-container"
        sx={{ maxHeight: 440 }}
      >
        <Table stickyHeader aria-label="expense table">
          <TableHead>
            <TableRow>
              <TableCell
                align="left"
                colSpan={2}
                style={{ fontWeight: 700, fontSize: "1.1rem" }}
              >
                Expense List
              </TableCell>
              <TableCell align="right" colSpan={2}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <DownloadFile expenses={yearFilter} />
                  <Filter data={onYearChange} />
                </div>
              </TableCell>
            </TableRow>

            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  align={column.align}
                  style={{
                    top: 70,
                    minWidth: column.minWidth,
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {/* CONDITION: If filtered data exists, show rows. Otherwise, show empty state message. */}
            {yearFilter.length > 0 ? (
              yearFilter
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((row) => {
                  return (
                    <TableRow hover role="checkbox" tabIndex={-1} key={row.id}>
                      {columns.map((column) => {
                        const value = row[column.id];
                        return (
                          <TableCell key={column.id} align={column.align}>
                            {column.format && typeof value === "number"
                              ? column.format(value)
                              : value}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  );
                })
            ) : (
              /* The Empty State Table Row Layout */
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  align="center"
                  style={{ padding: "40px 16px" }}
                >
                  <Typography
                    variant="body1"
                    style={{ color: "#6B7280", fontWeight: 500 }}
                  >
                    No expenses found for the year {getYear}.
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={yearFilter.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        className="table-pagination-container"
      />
    </Paper>
  );
}
