const API_BASE = (process.env.REACT_APP_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export async function authRequest(path, body, method = 'POST') {
  let response;
  try {
    response = await fetch(`${API_BASE}/api/auth/${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(getSessionToken() ? { Authorization: `Bearer ${getSessionToken()}` } : {}),
      },
      ...(method === 'GET' ? {} : { body: JSON.stringify(body || {}) }),
    });
  } catch {
    throw new Error('Could not reach the account service. Make sure the backend is running.');
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = response.status === 429
      ? 'Please wait a moment before trying again.'
      : (result.error || 'The request could not be completed.');
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }
  return result;
}

export function getSessionToken() {
  try { return localStorage.getItem('tesla-session-token') || ''; }
  catch { return ''; }
}
