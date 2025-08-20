const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export function getToken(key='token'){ return localStorage.getItem(key); }
export function setToken(token, key='token'){ if(token) localStorage.setItem(key, token); else localStorage.removeItem(key); }

export async function api(path, { method='GET', body, headers, auth='customer' } = {}){
  const token = getToken(auth==='admin' ? 'admin_token' : 'token');
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { 'Content-Type':'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(headers||{}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if(!res.ok){
    const msg = (await res.json().catch(()=>({}))).message || res.statusText;
    throw new Error(msg);
  }
  return res.json();
}
