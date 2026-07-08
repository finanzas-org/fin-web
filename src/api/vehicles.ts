import { httpClient } from './httpClient';

// Same pagination story as clients/credits: request the max page size so
// the UI can keep working with a plain in-memory array.

export function listVehicles(clienteId) {
  const params = { page_size: 100 };
  if (clienteId) params.cliente = clienteId;
  return httpClient.get('/vehicles/', { params }).then((res) => res.data.results);
}

export function getVehicle(id) {
  return httpClient.get(`/vehicles/${id}/`).then((res) => res.data);
}

export function createVehicle(data) {
  return httpClient.post('/vehicles/', data).then((res) => res.data);
}

export function updateVehicle(id, data) {
  return httpClient.put(`/vehicles/${id}/`, data).then((res) => res.data);
}
