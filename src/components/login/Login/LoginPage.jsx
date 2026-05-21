import Box from "@mui/material/Box";
import LoginForm from "../form/LoginForm";
import LoginFooter from "../footer/LoginFooter";

import "./LoginPage.css";

export default function LoginPage({ onSubmitData }) {
  return (
    <Box className="login-page-container">
      <Box className="login-card-section">
        <LoginForm userData={onSubmitData} />
      </Box>

      <Box className="login-footer-section">
        <LoginFooter />
      </Box>
    </Box>
  );
}
