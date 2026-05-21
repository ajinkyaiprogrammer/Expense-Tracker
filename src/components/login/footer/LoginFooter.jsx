import { AppBar, Toolbar, Link } from "@mui/material";
import "./LoginFooter.css";

export default function LoginFooter() {
  return (
    <AppBar position="static" elevation={0} className="fixed-glass-footer">
      <Toolbar className="footer-toolbar-layout">
        <Link underline="none" className="footer-navigation-link">
          Privacy Policy
        </Link>

        <Link underline="none" className="footer-navigation-link">
          Terms of Service
        </Link>

        <Link underline="none" className="footer-navigation-link">
          Help Center
        </Link>
      </Toolbar>
    </AppBar>
  );
}
