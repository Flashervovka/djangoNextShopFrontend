const API_URL = process.env.API_URL ?? 'http://localhost:8000/api/';

export async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    cache: 'no-store',
  });
  console.log('res', `${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status} on ${path}`);
  return res.json();
}
