// API client for the blog backend.
// - unwraps the { data, message, errors } envelope on success
// - throws a useful Error (message + field errors) on failure
// - attaches the JWT access token on authed calls and silently refreshes once on 401

const BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/v1"
).replace(/\/$/, "");

const ACCESS_KEY = "blog_access";
const REFRESH_KEY = "blog_refresh";

export const tokens = {
  get access() {
    return localStorage.getItem(ACCESS_KEY);
  },
  get refresh() {
    return localStorage.getItem(REFRESH_KEY);
  },
  save({ access, refresh }) {
    if (access) localStorage.setItem(ACCESS_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
  },
  clear() {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

function unwrap(body) {
  return body && typeof body === "object" && "data" in body ? body.data : body;
}

function toError(body, status) {
  const fieldErrors = body?.errors || null;
  let message = body?.message;
  if (!message && fieldErrors && typeof fieldErrors === "object") {
    const first = Object.values(fieldErrors)[0];
    message = Array.isArray(first) ? first[0] : String(first);
  }
  const error = new Error(message || `Request failed (${status}).`);
  error.status = status;
  error.fieldErrors = fieldErrors;
  return error;
}

async function refreshAccess() {
  if (!tokens.refresh) return false;
  try {
    const res = await fetch(`${BASE_URL}/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: tokens.refresh }),
    });
    if (!res.ok) return false;
    const data = unwrap(await res.json());
    if (data?.access) {
      tokens.save({ access: data.access });
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

async function send(path, { method = "GET", body, auth = false } = {}) {
  const makeRequest = () => {
    const headers = { "Content-Type": "application/json" };
    if (auth && tokens.access) headers.Authorization = `Bearer ${tokens.access}`;
    const opts = { method, headers };
    if (body !== undefined) opts.body = JSON.stringify(body);
    return fetch(`${BASE_URL}${path}`, opts);
  };

  let res;
  try {
    res = await makeRequest();
  } catch {
    throw new Error("Couldn’t reach the server. Is the API running?");
  }

  // access token likely expired — refresh once and retry
  if (res.status === 401 && auth && tokens.refresh) {
    if (await refreshAccess()) {
      res = await makeRequest();
    } else {
      tokens.clear();
    }
  }

  if (res.status === 204) return null;

  let payload = null;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok) throw toError(payload, res.status);
  return unwrap(payload);
}

// ---------- Posts ----------
export function getPosts({ page = 1, search = "", status = "", ordering = "-created_at" } = {}) {
  const params = new URLSearchParams({ page: String(page), ordering });
  if (search) params.set("search", search);
  if (status) params.set("status", status);
  return send(`/posts/?${params.toString()}`);
}

export const getPost = (id) => send(`/posts/${id}/`);
export const createPost = (data) => send(`/posts/`, { method: "POST", body: data, auth: true });
export const updatePost = (id, data) =>
  send(`/posts/${id}/`, { method: "PATCH", body: data, auth: true });
export const deletePost = (id) => send(`/posts/${id}/`, { method: "DELETE", auth: true });

// ---------- Auth ----------
export const auth = {
  async login(username, password) {
    const data = await send(`/auth/login/`, {
      method: "POST",
      body: { username, password },
    });
    tokens.save({ access: data.access, refresh: data.refresh });
    return data;
  },
  register: (form) => send(`/auth/register/`, { method: "POST", body: form }),
  me: () => send(`/auth/me/`, { auth: true }),
  logout: () => tokens.clear(),
};
