import { getAuthToken } from "./auth.js";
import { ENDPOINTS, VALID_STACKS, VALID_LEVELS, getValidPackages } from "./config.js";

async function Log(stack, level, pkg, message) {
  if (!VALID_STACKS.includes(stack)) {
    throw new Error(`Invalid stack "${stack}". Must be one of: ${VALID_STACKS.join(", ")}`);
  }
  if (!VALID_LEVELS.includes(level)) {
    throw new Error(`Invalid level "${level}". Must be one of: ${VALID_LEVELS.join(", ")}`);
  }
  const validPackages = getValidPackages(stack);
  if (!validPackages.includes(pkg)) {
    throw new Error(`Invalid package "${pkg}" for stack "${stack}". Must be one of: ${validPackages.join(", ")}`);
  }
  if (!message || typeof message !== "string") {
    throw new Error("Message must be a non-empty string.");
  }

  const token = await getAuthToken();
  const requestBody = { stack, level, package: pkg, message };

  const response = await fetch(ENDPOINTS.logs, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Log API failed (${response.status}): ${errorText}`);
  }

  return await response.json();
}

export { Log };
