import React from "react";
import { AppBar, Toolbar, Typography, Box, Badge, IconButton, useMediaQuery, useTheme } from "@mui/material";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function Header({ unreadCount, onRefresh, loading }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "linear-gradient(135deg, #0D47A1 0%, #1565C0 50%, #1976D2 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Badge badgeContent={unreadCount} color="error" max={99}
            sx={{ "& .MuiBadge-badge": { fontWeight: 700, fontSize: "0.7rem" } }}
          >
            <NotificationsActiveIcon sx={{ fontSize: isMobile ? 26 : 30 }} />
          </Badge>
          <Box>
            <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ fontWeight: 700, lineHeight: 1.2 }}>
              Campus Notifications
            </Typography>
            {!isMobile && (
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Stay updated with placements, results & events
              </Typography>
            )}
          </Box>
        </Box>
        <IconButton color="inherit" onClick={onRefresh} disabled={loading}
          sx={{
            animation: loading ? "spin 1s linear infinite" : "none",
            "@keyframes spin": { "0%": { transform: "rotate(0deg)" }, "100%": { transform: "rotate(360deg)" } },
          }}
        >
          <RefreshIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
