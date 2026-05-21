// import React from "react";
import { Box, Paper, Typography } from "@mui/material";
import { BarChart, LineChart } from "@mui/x-charts";
import "../charts/ExpenseChart.css";
import YearFilter from "./YearFilter";
import { useState } from "react";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function ExpenseCharts({ data }) {
  const yearlyMap = {};
  const yearMonthMap = Array(12).fill(0);
  const monthlyMap = Array(12).fill(0);

  const [getYear, setYear] = useState("ALL");

  function onYearChange(year) {
    setYear(year);
  }

  // Single pass to aggregate both yearly and monthly totals
  data.forEach(({ date, price }) => {
    if (!date) return;
    const [year, monthStr] = date.split("-");
    const amount = parseFloat(price) || 0;

    // Yearly mapping
    yearlyMap[year] = (yearlyMap[year] || 0) + amount;

    // Monthly mapping
    const monthIndex = parseInt(monthStr, 10) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      monthlyMap[monthIndex] += amount;
    }

    if (year === getYear) {
      yearMonthMap[monthIndex] += amount;
    }
  });
  // console.log(data);
  const setAll = getYear === "ALL";

  const sortedYears = Object.keys(yearlyMap).sort();
  const yearlyPrices = sortedYears.map((year) => yearlyMap[year]);

  const barChartAxis = setAll ? sortedYears : MONTHS;
  const barChartValues = setAll ? yearlyPrices : yearMonthMap;

  const hasData = barChartValues.some((amount) => amount > 0);

  return (
    <Box className="charts-flex-container">
      {/* Yearly Expense Chart */}
      <Paper elevation={0} className="chart-paper-panel">
        <Typography variant="h6" className="chart-panel-title">
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            {getYear === "ALL"
              ? "Yearly Expenses"
              : `Monthly Expenses (${getYear})`}
            <YearFilter getFilterYear={onYearChange} />
          </Box>
        </Typography>
        {hasData ? (
          <BarChart
            xAxis={[{ scaleType: "band", data: barChartAxis }]}
            series={[
              {
                data: barChartValues,
                label: "Total Spent ($)",
                color: "#4f46e5",
              },
            ]}
            height={280}
          />
        ) : (
          <Box className="chart-empty-placeholder">
            <Typography className="chart-empty-text">
              No yearly records found to map
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Monthly Expense Chart */}
      <Paper elevation={0} className="chart-paper-panel">
        <Typography variant="h6" className="chart-panel-title">
          Overall Monthly Spending Trends
        </Typography>
        {data.length > 0 ? (
          <LineChart
            xAxis={[{ scaleType: "band", data: MONTHS }]}
            series={[
              {
                data: monthlyMap,
                label: "Total Spent ($)",
                color: "#4f46e5",
                area: true,
              },
            ]}
            height={280}
          />
        ) : (
          <Box className="chart-empty-placeholder">
            <Typography className="chart-empty-text">
              No monthly activity found to trace
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
