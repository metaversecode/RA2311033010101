const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function calculatePriorityScore(notification) {
  const typeWeight = TYPE_WEIGHTS[notification.Type] || 0;
  const timestamp = new Date(notification.Timestamp).getTime();
  const now = Date.now();
  const ageInHours = (now - timestamp) / (1000 * 60 * 60);
  const recencyBonus = Math.exp(-ageInHours / 24);
  return typeWeight * 10 + recencyBonus;
}

function getTopNPriorityNotifications(notifications, n = 10) {
  if (!notifications || notifications.length === 0) return [];
  if (n <= 0) return [];

  const scored = notifications.map((notification) => ({
    ...notification,
    _priorityScore: calculatePriorityScore(notification),
  }));

  scored.sort((a, b) => b._priorityScore - a._priorityScore);
  return scored.slice(0, n);
}

function mergePriorityNotifications(existingTopN, newNotifications, n = 10) {
  const combined = [...existingTopN, ...newNotifications];
  const uniqueMap = new Map();
  combined.forEach((notification) => {
    if (!uniqueMap.has(notification.ID)) {
      uniqueMap.set(notification.ID, notification);
    }
  });
  const unique = Array.from(uniqueMap.values());
  return getTopNPriorityNotifications(unique, n);
}

export {
  TYPE_WEIGHTS,
  calculatePriorityScore,
  getTopNPriorityNotifications,
  mergePriorityNotifications,
};
