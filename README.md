# Expense Tracker

A React + Vite expense tracking dashboard built with Material UI and MUI charts.

## Overview

This project displays a modern expense dashboard with:

- A sidebar navigation panel and branded app shell.
- A top header with search input, notifications, and profile card.
- A balance summary card with an action button.
- A reusable dialog form to add new expenses.
- A filtered expense table with pagination and year selection.
- Yearly and monthly expense analytics charts.

## Key Features

- Preloaded expense dataset spanning 2022 to 2026.
- Add new expenses from the sidebar or balance card.
- Year filtering across the expense table and chart view.
- Sticky table header and pagination for large datasets.
- Bar chart for yearly totals and line chart for monthly trends.
- Responsive layout built with Material UI components.

## Architecture

### `src/App.jsx`

- Holds the main expense state and initial `data` array.
- Uses React `useState` to manage the dynamic expense list.
- `handleNewData` prepends a new expense item to the state.
- Renders the layout:
  - `Sidebar`
  - `Header`
  - `BalanceCard`
  - `ProductList`
  - `ExpenseCharts`

### Components

- `Sidebar` (`src/components/sideBar/Sidebar.jsx`)
  - Permanent drawer with app branding and navigation items.
  - Contains the embedded `Form` component so users can add expenses directly from the sidebar.

- `Header` (`src/components/header/Header.jsx`)
  - Sticky Material UI app bar with search input.
  - Includes notification and help icons.
  - Displays user avatar and membership status.

- `BalanceCard` (`src/components/balanceCard/BalanceCard.jsx`)
  - Computes total expense balance from `data`.
  - Shows formatted USD balance.
  - Provides the `Form` add-expense button.

- `ProductList` (`src/components/products/ProductList.jsx`)
  - Displays the expense list in a sticky table.
  - Uses `Filter` dropdown for year selection.
  - Supports pagination with rows per page options.
  - Shows an empty state message when no expenses match the selected year.

- `Filter` (`src/components/filter/Filter.jsx`)
  - Year dropdown selector with check icons.
  - Sends the selected year back to `ProductList`.

- `ExpenseCharts` (`src/components/charts/ExpenseChart.jsx`)
  - Aggregates expense data for charts.
  - Renders a bar chart for yearly totals.
  - Renders a line chart for overall monthly trend.
  - Uses `YearFilter` to toggle between yearly and monthly chart views.

- `YearFilter` (`src/components/charts/YearFilter.jsx`)
  - Dropdown year selector used by the chart panel.
  - Updates the chart view to show either yearly summaries or monthly detail for a selected year.

- `Form` (`src/components/form/Form.jsx`)
  - Material UI dialog with inputs for date, title, description, and price.
  - Submits expense data via `onFormData`.
  - Resets fields after submission or cancel.

## Tech Stack

- React 19
- Vite
- Material UI (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- MUI X Charts (`@mui/x-charts`)
- ESLint

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- Expenses are stored in component state and are not persisted across page refreshes.
- The chart year selector controls the bar chart mode, while the table filter controls table rows.

## Project Structure

- `src/App.jsx` – root component and state container
- `src/main.jsx` – React entry point
- `src/components/` – UI components
- `src/assets/` – static assets and images
- `src/index.css` / `src/App.css` – global and app styling
