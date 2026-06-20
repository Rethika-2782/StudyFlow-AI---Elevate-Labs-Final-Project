// js/api.js
// Shared helper functions used across signup, login, verify, and dashboard pages.
// Change API_BASE_URL to your deployed backend URL when you go live.

const API_BASE_URL = "http://localhost:5000/api/auth";

// Save user session in the browser
function saveSession(token, user) {
  localStorage.setItem("sf_token", token);
  localStorage.setItem("sf_user", JSON.stringify(user));
}

function getSession() {
  const token = localStorage.getItem("sf_token");
  const user = localStorage.getItem("sf_user");
  return { token, user: user ? JSON.parse(user) : null };
}

function clearSession() {
  localStorage.removeItem("sf_token");
  localStorage.removeItem("sf_user");
}

// Generic POST request helper
async function apiPost(path, body) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return { ok: res.ok, data };
}

// Generic GET request helper
async function apiGet(path, token) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  const data = await res.json();
  return { ok: res.ok, data };
}
