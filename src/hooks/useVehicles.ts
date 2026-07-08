import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listVehicles, createVehicle, updateVehicle } from '../api/vehicles';

export function useVehicles(clienteId) {
  return useQuery({
    queryKey: clienteId ? ['vehicles', { cliente: clienteId }] : ['vehicles'],
    queryFn: () => listVehicles(clienteId),
  });
}

// Same reasoning as useClient(dni): VehiculoListCreateView and
// VehiculoRetrieveUpdateView share the exact same VehiculoSerializer, so the
// list already carries every field the detail page needs. The route here
// gives us the numeric id directly (no dni-style lookup needed), so we
// resolve straight from the ['vehicles'] cache instead of firing a second
// GET /vehicles/{id}/ that would return identical data.
export function useVehicle(id) {
  const queryClient = useQueryClient();
  const { isLoading: vehiclesLoading } = useVehicles();

  return useQuery({
    queryKey: ['vehicle', id],
    queryFn: async () => {
      let list = queryClient.getQueryData(['vehicles']);
      let found = list?.find((v) => String(v.id) === String(id));
      if (!found) {
        list = await queryClient.fetchQuery({ queryKey: ['vehicles'], queryFn: () => listVehicles() });
        found = list?.find((v) => String(v.id) === String(id));
      }
      if (!found) throw new Error(`Vehículo con id ${id} no encontrado`);
      return found;
    },
    enabled: !!id && !vehiclesLoading,
  });
}

export function useCreateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createVehicle,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  });
}

export function useUpdateVehicle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateVehicle(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['vehicles'] }),
  });
}
