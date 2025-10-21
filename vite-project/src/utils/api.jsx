const API_BASE = "https://localhost:7283/api";

function buildUrl(url) {
  const base = API_BASE.replace(/\/+$/, "");
  const path = ("/" + url).replace(/\/{2,}/g, "/");
  return base + path;
}

export function setToken(t) { localStorage.setItem("token", t); }
export function clearToken() { localStorage.removeItem("token"); }
export function getToken() { return localStorage.getItem("token"); }

function parseJwt(token) {
  try {
    const b = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(atob(b).split("").map(c => "%" + ("00"+c.charCodeAt(0).toString(16)).slice(-2)).join(""));
    return JSON.parse(json);
  } catch { return null; }
}

export function getUserFromToken() {
  const t = getToken(); if (!t) return null;
  const p = parseJwt(t); if (!p) return null;

  const emailFromUri =
    p["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];

  return {
    email: p.email || emailFromUri || p.unique_name || p.name || null,
    sub: p.sub || p.nameid || p["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"] || null,
    exp: p.exp || null,

    roles: (() => {
      const r = p.role || p["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      if (!r) return [];
      return Array.isArray(r) ? r : [r];
    })()
  };
}

export function isLoggedIn() {
  const u = getUserFromToken();
  if (!u) return false;
  return !u.exp || u.exp * 1000 > Date.now();
}

async function request(method, url, body, opts = {}) {
  const { okOn401 = false } = opts;
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(buildUrl(url), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && okOn401) {
    return { data: null, unauthorized: true, status: 401 };
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const err = new Error(text || res.statusText);
    err.status = res.status;
    throw err;
  }
  const hasBody = res.status !== 204 &&
    res.headers.get("content-type")?.includes("application/json");
  const data = hasBody ? await res.json() : null;
  return { data, unauthorized: false, status: res.status };
}

export const apiGet    = (url, opts)       => request("GET", url, null, opts);
export const apiPost   = (url, body, opts) => request("POST", url, body, opts);
export const apiPut    = (url, body, opts) => request("PUT", url, body, opts);
export const apiDelete = (url, opts)       => request("DELETE", url, null, opts);
