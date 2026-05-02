import React from "react";
import { Box, ToggleButtonGroup, ToggleButton, Typography, useMediaQuery, useTheme } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import AllInboxIcon from "@mui/icons-material/AllInbox";

const FILTERS = [
  { value: "", label: "All", icon: <AllInboxIcon fontSize="small" /> },
  { value: "Placement", label: "Placements", icon: <WorkIcon fontSize="small" /> },
  { value: "Result", label: "Results", icon: <EmojiEventsIcon fontSize="small" /> },
  { value: "Event", label: "Events", icon: <EventIcon fontSize="small" /> },
];

export default function FilterBar({ activeFilter, onFilterChange }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="caption" sx={{ display: "block", mb: 1, fontWeight: 600, color: "text.secondary", textTransform: "uppercase", letterSpacing: "0.5px" }}>
        Filter by Type
      </Typography>
      <ToggleButtonGroup
        value={activeFilter} exclusive
        onChange={(e, val) => { if (val !== null) onFilterChange(val); }}
        size={isMobile ? "small" : "medium"}
        sx={{
          flexWrap: "wrap", gap: 0.5,
          "& .MuiToggleButton-root": {
            border: "1px solid #E0E0E0",
            "&.Mui-selected": { backgroundColor: "#1565C0", color: "#FFFFFF", "&:hover": { backgroundColor: "#0D47A1" } },
          },
        }}
      >
        {FILTERS.map((f) => (
          <ToggleButton key={f.value} value={f.value} sx={{ gap: 0.5, px: { xs: 1.5, sm: 2 } }}>
            {f.icon}
            {!isMobile && f.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
