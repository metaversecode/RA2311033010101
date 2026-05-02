import React, { useState, useEffect, useCallback } from "react";
import {
  ThemeProvider, CssBaseline, Container, Box, Typography,
  Tabs, Tab, Pagination, Alert, Skeleton, Paper, Chip, Fade, Snackbar, TextField,
} from "@mui/material";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import InboxIcon from "@mui/icons-material/Inbox";
import theme from "./theme";
import { fetchNotifications, fetchAllNotifications, sendLog } from "./api";
import { getTopNPriorityNotifications } from "./priority";
import Header from "./components/Header";
import NotificationCard from "./components/NotificationCard";
import FilterBar from "./components/FilterBar";

const VIEWED_KEY = "notification_viewed_ids";

function getViewedIds() {
  try {
    const stored = localStorage.getItem(VIEWED_KEY);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch { return new Set(); }
}

function saveViewedIds(ids) {
  localStorage.setItem(VIEWED_KEY, JSON.stringify([...ids]));
}

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState(getViewedIds());
  const [snackbar, setSnackbar] = useState({ open: false, message: "" });
  const [topN, setTopN] = useState(10);

  const loadNotifications = useCallback(async (showSnackbar = false) => {
    setLoading(true);
    setError(null);
    try {
      sendLog("info", "api", `Fetching notifications - page: ${page}, filter: ${filter || "all"}`);

      const data = await fetchNotifications({ limit: 10, page, notificationType: filter });
      const notifs = data.notifications || [];
      setNotifications(notifs);
      sendLog("info", "state", `Loaded ${notifs.length} notifications`);

      if (activeTab === 1 || !filter) {
        const allNotifs = await fetchAllNotifications(5);
        const topPriority = getTopNPriorityNotifications(allNotifs, topN);
        setPriorityNotifications(topPriority);
        sendLog("info", "state", `Computed top ${topN} priority from ${allNotifs.length} total`);
      }

      if (showSnackbar) setSnackbar({ open: true, message: "Refreshed!" });
    } catch (err) {
      setError(err.message);
      sendLog("error", "api", `Fetch failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [page, filter, activeTab, topN]);

  useEffect(() => {
    sendLog("info", "page", "App mounted");
    loadNotifications();
  }, [loadNotifications]);

  const handleMarkViewed = useCallback((id) => {
    const next = new Set(viewedIds);
    if (next.has(id)) return;
    next.add(id);
    setViewedIds(next);
    saveViewedIds(next);
    sendLog("info", "component", `Marked ${id} as viewed`);
  }, [viewedIds]);

  const handleFilterChange = useCallback((val) => {
    setFilter(val);
    setPage(1);
    sendLog("info", "component", `Filter: ${val || "all"}`);
  }, []);

  const handleTabChange = useCallback((e, val) => {
    setActiveTab(val);
    setPage(1);
    sendLog("info", "page", `Tab: ${val === 0 ? "All" : "Priority"}`);
  }, []);

  const handlePageChange = useCallback((e, val) => {
    setPage(val);
    sendLog("info", "page", `Page: ${val}`);
  }, []);

  const displayNotifications = activeTab === 1 ? priorityNotifications : notifications;
  const unreadCount = notifications.filter((n) => !viewedIds.has(n.ID)).length;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
        <Header unreadCount={unreadCount} onRefresh={() => loadNotifications(true)} loading={loading} />

        <Container maxWidth="md" sx={{ py: 3 }}>
          <Paper elevation={0} sx={{ mb: 2, borderRadius: 2, border: "1px solid #E0E0E0", overflow: "hidden" }}>
            <Tabs value={activeTab} onChange={handleTabChange} variant="fullWidth"
              sx={{ "& .MuiTab-root": { fontWeight: 600, py: 1.5, textTransform: "none" } }}
            >
              <Tab icon={<InboxIcon />} iconPosition="start" label="All Notifications" id="tab-all" />
              <Tab icon={<PriorityHighIcon />} iconPosition="start" label={`Priority Inbox (Top ${topN})`} id="tab-priority" />
            </Tabs>
          </Paper>

          {activeTab === 0 && (
            <Fade in>
              <Box><FilterBar activeFilter={filter} onFilterChange={handleFilterChange} /></Box>
            </Fade>
          )}

          {activeTab === 1 && (
            <Fade in>
              <Box sx={{ mb: 2, display: "flex", alignItems: "center", gap: 2 }}>
                <Typography variant="body2" color="text.secondary" fontWeight={600}>Show Top:</Typography>
                <TextField type="number" size="small" value={topN}
                  onChange={(e) => setTopN(Math.max(1, Math.min(100, parseInt(e.target.value) || 10)))}
                  sx={{ width: 80 }}
                  slotProps={{ htmlInput: { min: 1, max: 100 } }}
                />
                <Typography variant="caption" color="text.secondary">priority notifications</Typography>
              </Box>
            </Fade>
          )}

          {!loading && !error && (
            <Box sx={{ mb: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
              <Chip size="small" label={`${displayNotifications.length} notifications`} variant="outlined" color="primary" />
              {activeTab === 0 && (
                <Chip size="small" label={`${unreadCount} unread`}
                  sx={{ backgroundColor: unreadCount > 0 ? "#E3F2FD" : "#F5F5F5", color: unreadCount > 0 ? "#1565C0" : "#9E9E9E", fontWeight: 600 }}
                />
              )}
              {activeTab === 1 && (
                <Chip size="small" label="Sorted by priority score"
                  sx={{ backgroundColor: "#FFF8E1", color: "#F57F17", fontWeight: 600 }}
                />
              )}
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}
              action={<Typography variant="body2" sx={{ cursor: "pointer", textDecoration: "underline", fontWeight: 600 }} onClick={() => loadNotifications()}>Retry</Typography>}
            >
              {error}
            </Alert>
          )}

          {loading && (
            <Box>
              {[...Array(5)].map((_, i) => (
                <Paper key={i} sx={{ p: 2.5, mb: 1.5, borderRadius: 2, borderLeft: "4px solid #E0E0E0" }}>
                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <Skeleton width={80} height={26} sx={{ borderRadius: 1 }} />
                    <Skeleton width={40} height={22} sx={{ borderRadius: 1 }} />
                  </Box>
                  <Skeleton width="80%" height={24} />
                  <Skeleton width="40%" height={16} sx={{ mt: 0.5 }} />
                </Paper>
              ))}
            </Box>
          )}

          {!loading && !error && (
            <Fade in>
              <Box>
                {displayNotifications.length === 0 ? (
                  <Paper sx={{ p: 6, textAlign: "center", borderRadius: 2, backgroundColor: "#FAFAFA" }}>
                    <InboxIcon sx={{ fontSize: 64, color: "#BDBDBD", mb: 2 }} />
                    <Typography variant="h6" color="text.secondary">No notifications found</Typography>
                    <Typography variant="body2" color="text.disabled">
                      {filter ? `No ${filter.toLowerCase()} notifications available.` : "Check back later for updates."}
                    </Typography>
                  </Paper>
                ) : (
                  displayNotifications.map((notif, idx) => (
                    <NotificationCard
                      key={notif.ID}
                      notification={notif}
                      isViewed={viewedIds.has(notif.ID)}
                      onMarkViewed={handleMarkViewed}
                      showPriority={activeTab === 1}
                      priorityRank={activeTab === 1 ? idx + 1 : null}
                    />
                  ))
                )}
              </Box>
            </Fade>
          )}

          {activeTab === 0 && !loading && notifications.length > 0 && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 3, mb: 2 }}>
              <Pagination count={10} page={page} onChange={handlePageChange} color="primary" shape="rounded"
                showFirstButton showLastButton
                sx={{ "& .MuiPaginationItem-root": { fontWeight: 600 } }}
              />
            </Box>
          )}
        </Container>

        <Snackbar open={snackbar.open} autoHideDuration={2000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          message={snackbar.message}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        />
      </Box>
    </ThemeProvider>
  );
}
