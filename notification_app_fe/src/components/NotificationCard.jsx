import React from "react";
import { Card, CardContent, Typography, Chip, Box, IconButton, Tooltip } from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import EventIcon from "@mui/icons-material/Event";
import FiberNewIcon from "@mui/icons-material/FiberNew";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StarIcon from "@mui/icons-material/Star";

const TYPE_CONFIG = {
  Placement: {
    color: "#2E7D32", bgColor: "#E8F5E9",
    icon: <WorkIcon fontSize="small" />, label: "Placement",
  },
  Result: {
    color: "#E65100", bgColor: "#FFF3E0",
    icon: <EmojiEventsIcon fontSize="small" />, label: "Result",
  },
  Event: {
    color: "#1565C0", bgColor: "#E3F2FD",
    icon: <EventIcon fontSize="small" />, label: "Event",
  },
};

function formatTime(timestamp) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function NotificationCard({ notification, isViewed, onMarkViewed, showPriority, priorityRank }) {
  const config = TYPE_CONFIG[notification.Type] || TYPE_CONFIG.Event;

  return (
    <Card
      id={`notification-${notification.ID}`}
      sx={{
        mb: 1.5,
        borderLeft: `4px solid ${config.color}`,
        backgroundColor: isViewed ? "#FAFAFA" : "#FFFFFF",
        opacity: isViewed ? 0.85 : 1,
        cursor: "pointer",
      }}
      onClick={() => onMarkViewed(notification.ID)}
    >
      <CardContent sx={{ py: 2, px: 2.5, "&:last-child": { pb: 2 } }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1 }}>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75, flexWrap: "wrap" }}>
              {showPriority && priorityRank && (
                <Chip
                  icon={<StarIcon sx={{ fontSize: 14 }} />}
                  label={`#${priorityRank}`}
                  size="small"
                  sx={{ backgroundColor: "#FFF8E1", color: "#F57F17", fontWeight: 700, fontSize: "0.7rem", height: 24 }}
                />
              )}
              <Chip
                icon={config.icon}
                label={config.label}
                size="small"
                sx={{
                  backgroundColor: config.bgColor, color: config.color,
                  fontSize: "0.75rem", height: 26,
                  "& .MuiChip-icon": { color: config.color },
                }}
              />
              {!isViewed && (
                <Chip
                  icon={<FiberNewIcon sx={{ fontSize: 14 }} />}
                  label="New"
                  size="small"
                  sx={{
                    backgroundColor: "#E3F2FD", color: "#1565C0",
                    fontSize: "0.7rem", height: 22,
                    "& .MuiChip-icon": { color: "#1565C0" },
                  }}
                />
              )}
            </Box>
            <Typography
              variant="body1"
              sx={{
                fontWeight: isViewed ? 400 : 600,
                color: isViewed ? "text.secondary" : "text.primary",
                lineHeight: 1.5, wordBreak: "break-word",
              }}
            >
              {notification.Message}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 0.5, flexShrink: 0 }}>
            <Typography variant="caption" sx={{ color: "text.disabled", whiteSpace: "nowrap" }}>
              {formatTime(notification.Timestamp)}
            </Typography>
            {!isViewed ? (
              <Tooltip title="Mark as read">
                <IconButton
                  size="small"
                  onClick={(e) => { e.stopPropagation(); onMarkViewed(notification.ID); }}
                  sx={{ color: config.color }}
                >
                  <CheckCircleIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            ) : (
              <Typography variant="caption" sx={{ color: "text.disabled", fontSize: "0.65rem" }}>
                Read
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
