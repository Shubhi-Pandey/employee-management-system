const BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw { message: 'Cannot reach the server. Is the backend running?', errors: [] };
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw { message: body.message || 'Something went wrong', errors: body.errors || [] };
  return body;
}

export const getEmployees = ({ search = '', status = '' } = {}) => {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (status) params.set('status', status);
  return request(`/employees?${params.toString()}`);
};

export const createEmployee = (data) =>
  request('/employees', { method: 'POST', body: JSON.stringify(data) });

export const updateEmployee = (id, data) =>
  request(`/employees/${id}`, { method: 'PUT', body: JSON.stringify(data) });

export const deleteEmployee = (id) => request(`/employees/${id}`, { method: 'DELETE' });
