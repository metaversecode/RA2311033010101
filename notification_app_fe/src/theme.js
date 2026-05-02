import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1565C0", light: "#42A5F5", dark: "#0D47A1" },
    secondary: { main: "#7C4DFF", light: "#B388FF", dark: "#651FFF" },
    background: { default: "#F0F4F8", paper: "#FFFFFF" },
    success: { main: "#2E7D32" },
    warning: { main: "#ED6C02" },
    info: { main: "#1565C0" },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', -apple-system, sans-serif",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 500 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 6px 24px rgba(0,0,0,0.1)",
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600, borderRadius: 8 } },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: "none", fontWeight: 600, padding: "8px 20px" },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: { borderRadius: "8px !important", textTransform: "none", fontWeight: 600 },
      },
    },
  },
});

export default theme;
