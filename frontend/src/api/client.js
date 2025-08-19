export async function api(path, { method='GET', body } = {}){
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include'
  });
  if(!res.ok){
    let msg = 'Request failed';
    try{ const j = await res.json(); msg = j.message || msg }catch{}
    throw new Error(msg);
  }
  return res.json();
}
