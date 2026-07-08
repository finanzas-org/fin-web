import { httpClient } from './httpClient';

export function listCredits(estado) {
  const params = { page_size: 100 };
  if (estado) params.estado = estado;
  return httpClient.get('/credits/', { params }).then((res) => res.data.results);
}

export function getCredit(id) {
  return httpClient.get(`/credits/${id}/`).then((res) => res.data);
}

// Plain array, not paginated (ScheduleView is a bare APIView). Comes back
// empty for a credit still in BORRADOR — that's expected, not an error.
export function getCreditSchedule(id) {
  return httpClient.get(`/credits/${id}/schedule/`).then((res) => res.data);
}

export function createCredit(data) {
  return httpClient.post('/credits/', data).then((res) => res.data);
}

export function updateCredit(id, data) {
  return httpClient.put(`/credits/${id}/`, data).then((res) => res.data);
}

// May raise an uncaught 500 on the backend (Newton-Raphson ValueError with
// no try/except around it) — callers should special-case status >= 500
// instead of trying to read response.data as structured JSON.
export function calculateCredit(id) {
  return httpClient.post(`/credits/${id}/calculate/`).then((res) => res.data);
}
