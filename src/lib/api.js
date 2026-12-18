/** Small fetch wrapper for the Luxe Gatherings API. */
const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

const read = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
export const getToken = () => read('lg_token');
export const getAdminToken = () => read('lg_admin_token');

export async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) {
    const err = new Error((data && data.error) || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

/** Public / customer calls: /api/... (sends the customer token when signed in). */
export const api = (path, opts = {}) => request('/api' + path, { token: getToken(), ...opts });

/** Admin calls: /api/admin/... */
export const adminApi = (path, opts = {}) =>
  request('/api/admin' + path, { token: getAdminToken(), ...opts }).catch((err) => {
    if (err.status === 401 || err.status === 403) {
      try { localStorage.removeItem('lg_admin'); localStorage.removeItem('lg_admin_token'); } catch { /* ignore */ }
      if (typeof window !== 'undefined' && !window.location.pathname.startsWith('/admin/login')) window.location.assign('/admin/login');
    }
    throw err;
  });

/* ---------- session helpers ---------- */
export function saveSession({ token, user }) {
  try {
    localStorage.setItem('lg_token', token);
    localStorage.setItem('lg_user', JSON.stringify(user));
    localStorage.setItem('lg_auth', '1');
    localStorage.removeItem('lg_guest');
  } catch { /* ignore */ }
}
export function clearSession() {
  try { ['lg_token', 'lg_user', 'lg_auth', 'lg_guest'].forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ }
}
export function currentUser() {
  try { return JSON.parse(localStorage.getItem('lg_user') || 'null'); } catch { return null; }
}

/** Multipart upload to Cloudinary through the admin API. Resolves to { url, publicId }. */
export async function adminUpload(file, folder = 'products') {
  const form = new FormData();
  form.append('file', file);
  form.append('folder', folder);
  const res = await fetch(BASE + '/api/admin/uploads', { method: 'POST', headers: { Authorization: `Bearer ${getAdminToken()}` }, body: form });
  let data = null;
  try { data = await res.json(); } catch { /* empty */ }
  if (!res.ok) throw new Error((data && data.error) || `Upload failed (${res.status})`);
  return data;
}
