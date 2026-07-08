import { httpClient } from './httpClient';

// The backend paginates every list endpoint (StandardPagination, page_size=20,
// max_page_size=100). We request the max page size so the UI can keep working
// with a plain in-memory array, same as the rest of the app expects.

export function listClients() {
  return httpClient
    .get('/clients/', { params: { page_size: 100 } })
    .then((res) => res.data.results);
}

export function getClient(id) {
  return httpClient.get(`/clients/${id}/`).then((res) => res.data);
}

export function createClient(data) {
  return httpClient.post('/clients/', data).then((res) => res.data);
}

export function updateClient(id, data) {
  return httpClient.put(`/clients/${id}/`, data).then((res) => res.data);
}

export function listCreditsByClient(id) {
  return httpClient
    .get('/credits/', { params: { cliente: id, page_size: 100 } })
    .then((res) => res.data.results);
}
