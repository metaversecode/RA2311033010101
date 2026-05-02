# Notification System Design

## Priority Inbox Algorithm

### Problem
Students receive too many notifications and miss important ones. Need a way to surface the most important unread notifications.

### How priority scoring works

Each notification gets a score based on two things:

1. **Type weight** - Placement (3) > Result (2) > Event (1)
2. **Recency** - newer notifications get a bonus using exponential decay

Formula: `score = typeWeight * 10 + e^(-ageInHours / 24)`

This means type is always the main factor, but among same-type notifications newer ones rank higher.

### Getting top N

- Score all notifications
- Sort by score descending
- Take first N

When new notifications come in, we merge them with existing top N and re-sort, so we don't need to reprocess everything.

### Data flow

1. Fetch notifications from API (paginated)
2. Calculate priority score for each
3. Sort and pick top N
4. Display in priority inbox tab
5. When user refreshes, merge new data with existing priorities

### Frontend implementation

- React with Material UI
- Two tabs: All Notifications and Priority Inbox
- Filtering by notification type
- Read/unread tracking using localStorage
- Pagination for browsing all notifications
- Logging middleware sends activity logs to server
