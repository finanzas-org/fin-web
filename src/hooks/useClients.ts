import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listClients, createClient, updateClient, listCreditsByClient } from '../api/clients';

export function useClients() {
  return useQuery({ queryKey: ['clients'], queryFn: listClients });
}

// The backend only supports GET/PUT by numeric id, not by dni. The list
// endpoint (GET /clients/) returns the exact same fields as the detail
// endpoint (same ClienteSerializer on both views), so instead of paying for
// a second network round-trip we resolve the dni → record straight out of
// the ['clients'] cache. Only refetch the list if the record truly isn't
// there yet (e.g. someone opened /clients/:dni directly, before the list
// query ever ran).
export function useClient(dni) {
  const queryClient = useQueryClient();
  const { isLoading: clientsLoading } = useClients();

  return useQuery({
    queryKey: ['client', dni],
    queryFn: async () => {
      let list = queryClient.getQueryData(['clients']);
      let found = list?.find((c) => c.dni === dni);
      if (!found) {
        list = await queryClient.fetchQuery({ queryKey: ['clients'], queryFn: listClients });
        found = list?.find((c) => c.dni === dni);
      }
      if (!found) throw new Error(`Cliente con DNI ${dni} no encontrado`);
      return found;
    },
    enabled: !!dni && !clientsLoading,
  });
}

export function useClientCredits(id) {
  return useQuery({
    queryKey: ['clients', id, 'credits'],
    queryFn: () => listCreditsByClient(id),
    enabled: !!id,
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createClient,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });
}

export function useUpdateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateClient(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clients'] }),
  });
}
