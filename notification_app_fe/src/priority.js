const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function calculatePriorityScore(notification) {
  const typeWeight = TYPE_WEIGHTS[notification.Type] || 0;
  const ts = new Date(notification.Timestamp).getTime();
  const ageInHours = (Date.now() - ts) / (1000 * 60 * 60);
  const recencyBonus = Math.exp(-ageInHours / 24);
  return typeWeight * 10 + recencyBonus;
}

export function getTopNPriorityNotifications(notifications, n = 10) {
  if (!notifications || notifications.length === 0) return [];
  if (n <= 0) return [];

  const scored = notifications.map((notif) => ({
    ...notif,
    _priorityScore: calculatePriorityScore(notif),
  }));

  scored.sort((a, b) => b._priorityScore - a._priorityScore);
  return scored.slice(0, n);
}
