const API_BASE_URL = "http://20.207.122.201/evaluation-service";

const CREDENTIALS = {
  email: "ss9683@srmist.edu.in",
  name: "suraj suman",
  rollNo: "ra2311033010101",
  accessCode: "QkbpxH",
  clientID: "7b1235f0-e464-4b03-89a8-45534241d396",
  clientSecret: "QvyAMyCtjYEHkWnZ",
};

const ENDPOINTS = {
  auth: `${API_BASE_URL}/auth`,
  logs: `${API_BASE_URL}/logs`,
  notifications: `${API_BASE_URL}/notifications`,
  register: `${API_BASE_URL}/register`,
};

const VALID_STACKS = ["backend", "frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];

const BACKEND_ONLY_PACKAGES = [
  "cache", "controller", "cron_job", "db", "domain",
  "handler", "repository", "route", "service",
];

const FRONTEND_ONLY_PACKAGES = [
  "api", "component", "hook", "page", "state", "style",
];

const SHARED_PACKAGES = ["auth", "config", "middleware", "utils"];

function getValidPackages(stack) {
  const shared = [...SHARED_PACKAGES];
  if (stack === "backend") return [...BACKEND_ONLY_PACKAGES, ...shared];
  if (stack === "frontend") return [...FRONTEND_ONLY_PACKAGES, ...shared];
  return shared;
}

export {
  API_BASE_URL, CREDENTIALS, ENDPOINTS,
  VALID_STACKS, VALID_LEVELS,
  BACKEND_ONLY_PACKAGES, FRONTEND_ONLY_PACKAGES, SHARED_PACKAGES,
  getValidPackages,
};
