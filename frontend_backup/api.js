// One place for every call to the backend.
const BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem("session")) || null;
  } catch {
    return null;
  }
}
export function saveSession(session) {
  localStorage.setItem("session", JSON.stringify(session));
}
export function clearSession() {
  localStorage.removeItem("session");
}

export async function api(path, method = "GET", body) {
  const session = getSession();
  const headers = { "Content-Type": "application/json" };
  if (session?.token) headers.Authorization = `Bearer ${session.token}`;

  let response;
  try {
    response = await fetch(BASE + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    /* empty response */
  }

  if (!response.ok) {
    if (response.status === 401 && session) {
      clearSession();
      window.location.reload();
    }
    let message = data?.detail;
    if (Array.isArray(message)) message = message.map((m) => m.msg).join(", ");
    throw new Error(message || `Request failed (${response.status})`);
  }
  return data;
}

export const formatDate = (value) => (value ? new Date(value).toLocaleString() : "");
