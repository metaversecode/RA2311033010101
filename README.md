# Campus Notifications Microservice

React frontend for campus notifications - displays placements, results and events with priority inbox.

## Setup

```bash
cd notification_app_fe
npm install
npm run dev
```

Runs on http://localhost:3000

## Features
- Notification list with pagination
- Priority inbox (top N notifications by importance)
- Filter by type (Placement/Result/Event)
- New vs viewed tracking
- Responsive layout
- Logging middleware integration

## Structure
```
├── logging_middleware/
├── notification_app_fe/
├── notification_system_design.md
└── .gitignore
```
