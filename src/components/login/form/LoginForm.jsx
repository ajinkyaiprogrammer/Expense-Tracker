// import { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Link,
  Divider,
  Stack,
} from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import AppleIcon from "@mui/icons-material/Apple";

import "./LoginForm.css";
import { useEffect, useRef } from "react";
// import { useState } from "react";

export default function LoginForm({ userData }) {
  // const [formData, setFormdata] = useState({
  //   email: "",
  //   password: "",
  // });

  // const [emailError, setEmailError] = useState("");

  const inputFocus = useRef(null);

  useEffect(() => {
    inputFocus.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.target);

    // const regex =
    //   /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|co|net|org|in|edu|gov)$/i;

    // const email = data.get("email");

    // if (!regex.test(email)) {
    //   setEmailError("Please enter valid email");
    //   return;
    // } else {
    //   setEmailError("");
    // }

    const emailPass = {
      email: data.get("email"),
      password: data.get("password"),
    };

    // setFormdata((prevData) => ({
    //   ...prevData,
    //   email: data.get("email"),
    //   password: data.get("password"),
    // }));

    userData(emailPass);
    // localStorage.setItem("userLoginData", JSON.stringify(emailPass));
  };

  return (
    <Container maxWidth="xs" sx={{ px: 2 }}>
      <Box className="glassEffect-card">
        <Typography variant="h5" className="form-header-title">
          Zenith Finance
        </Typography>

        <Typography variant="body1" className="form-header-welcome">
          Welcome Back
        </Typography>

        <Typography variant="caption" className="form-header-subtitle">
          Log in to manage your expenses
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          // noValidate
          sx={{ width: "100%" }}
        >
          <Typography variant="caption" className="input-field-label">
            Email Address
          </Typography>

          <TextField
            margin="dense"
            fullWidth
            type="email"
            name="email"
            inputRef={inputFocus}
            // error={!!emailError}
            // helperText={emailError}
            placeholder="name@company.com"
            size="small"
            required
            className="custom-input"
            slotProps={{
              htmlInput: {
                pattern: "^[^\\s@]+@[^\\s@]+\\.(com|in|org|co|net|edu|io)$",
                title: "Please enter valid email",
              },
            }}
          />

          <Box className="password-header-row">
            <Typography variant="caption" className="input-field-label">
              Password
            </Typography>
            <Link href="" className="forgot-password-link">
              Forgot password?
            </Link>
          </Box>

          <TextField
            margin="dense"
            required
            fullWidth
            name="password"
            type="password"
            id="password"
            placeholder="••••••••"
            size="small"
            className="custom-input"
            slotProps={{
              htmlInput: {
                pattern:
                  "(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,}",
                title: "8+ chars, letter, number & special char required",
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            className="signin-button"
          >
            Sign In
          </Button>

          <Divider className="form-divider">Or continue with</Divider>

          <Stack direction="row" spacing={2} sx={{ mb: 2.5 }}>
            <Button
              fullWidth
              variant="outlined"
              size="small"
              startIcon={<GoogleIcon className="redirect-icon" />}
              className="redirect-button"
            >
              Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              size="small"
              startIcon={<AppleIcon className="redirect-icon" />}
              className="redirect-button"
            >
              Apple
            </Button>
          </Stack>

          <Box className="register-footer-redirect">
            <Typography variant="caption">
              Don't have an account?{" "}
              <Link href="" className="signup-highlight-link">
                Sign Up
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
