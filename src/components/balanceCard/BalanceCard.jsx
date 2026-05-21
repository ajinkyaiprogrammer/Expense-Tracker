import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

// Stylesheet
import "./BalanceCard.css";
import Form from "../form/Form";

export default function BalanceCard({ onFormSubmit, data }) {
  const totalExpense = data.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    return sum + price;
  }, 0);

  const formattedBalance = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalExpense);

  return (
    <Box className="balance-card">
      {/* Left Column: Totals & Selection */}
      <Box className="balance-left-content">
        <Typography variant="caption" className="balance-label">
          TOTAL BALANCE MANAGED
        </Typography>
        <Typography variant="h3" className="balance-amount">
          {formattedBalance}
        </Typography>
      </Box>

      <Form onFormData={onFormSubmit} />
    </Box>
  );
}
