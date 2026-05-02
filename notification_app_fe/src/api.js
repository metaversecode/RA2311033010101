const API_BASE_URL = "/api";

const CREDENTIALS = {
  email: "ss9683@srmist.edu.in",
  name: "suraj suman",
  rollNo: "ra2311033010101",
  accessCode: "QkbpxH",
  clientID: "7b1235f0-e464-4b03-89a8-45534241d396",
  clientSecret: "QvyAMyCtjYEHkWnZ",
};

let cachedToken = null;
let tokenExpiresAt = 0;

export async function getAuthToken() {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < tokenExpiresAt - 60) {
    return cachedToken;
  }

  const res = await fetch(`${API_BASE_URL}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(CREDENTIALS),
  });

  if (!res.ok) {
    throw new Error(`Auth failed (${res.status})`);
  }

  const data = await res.json();
  cachedToken = data.access_token;
  tokenExpiresAt = data.expires_in;
  return cachedToken;
}

export async function fetchNotifications({ limit = 10, page = 1, notificationType = "" } = {}) {
  const token = await getAuthToken();
  const params = new URLSearchParams();
  params.set("limit", Math.min(limit, 10).toString());
  params.set("page", page.toString());
  if (notificationType) params.set("notification_type", notificationType);

  const res = await fetch(`${API_BASE_URL}/notifications?${params.toString()}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error(`Fetch failed (${res.status})`);
  }
  return await res.json();
}

export async function fetchAllNotifications(pages = 5) {
  const all = [];
  for (let p = 1; p <= pages; p++) {
    try {
      const data = await fetchNotifications({ limit: 10, page: p });
      const notifs = data.notifications || [];
      all.push(...notifs);
      if (notifs.length < 10) break;
    } catch {
      break;
    }
  }
  return all;
}

export async function sendLog(level, pkg, message) {
  try {
    const token = await getAuthToken();
    await fetch(`${API_BASE_URL}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ stack: "frontend", level, package: pkg, message }),
    });
  } catch (err) {
    console.error("Log error:", err.message);
  }
}
