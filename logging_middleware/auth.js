import { CREDENTIALS, ENDPOINTS } from "./config.js";

let cachedToken = null;
let tokenExpiresAt = 0;

async function getAuthToken() {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && now < tokenExpiresAt - 60) {
    return cachedToken;
  }

  const response = await fetch(ENDPOINTS.auth, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(CREDENTIALS),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Authentication failed (${response.status}): ${errorText}`);
  }

  const data = await response.json();
  cachedToken = data.access_token;
  tokenExpiresAt = data.expires_in;
  return cachedToken;
}

function clearTokenCache() {
  cachedToken = null;
  tokenExpiresAt = 0;
}

export { getAuthToken, clearTokenCache };
