import { useQuery, useQueries, useMutation, useQueryClient } from '@tanstack/react-query';
import { listCredits, getCredit, getCreditSchedule, createCredit, updateCredit, calculateCredit } from '../api/credits';

export function useCredits(estado) {
  return useQuery({
    queryKey: ['credits', estado],
    queryFn: () => listCredits(estado),
  });
}

export function useCredit(id) {
  return useQuery({
    queryKey: ['credits', id],
    queryFn: () => getCredit(id),
    enabled: !!id,
  });
}

export function useCreditSchedule(id) {
  const [creditQuery, scheduleQuery] = useQueries({
    queries: [
      { queryKey: ['credits', id], queryFn: () => getCredit(id), enabled: !!id },
      { queryKey: ['credits', id, 'schedule'], queryFn: () => getCreditSchedule(id), enabled: !!id },
    ],
  });

  return {
    credito: creditQuery.data,
    cronograma: scheduleQuery.data,
    isLoading: creditQuery.isLoading || scheduleQuery.isLoading,
    error: creditQuery.error || scheduleQuery.error,
  };
}

export function useCreateCredit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCredit,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['credits'] }),
  });
}

export function useUpdateCredit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => updateCredit(id, data),
    onSuccess: (_data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['credits'] });
      queryClient.invalidateQueries({ queryKey: ['credits', id] });
    },
  });
}

// NOTE on error handling: calculateCredit() can 500 with an unstructured body
// (backend's Newton-Raphson raises ValueError with no try/except around it).
// Consumers should check error.response?.status >= 500 and show a generic
// message instead of trying to read error.response.data as JSON.
export function useCalculateCredit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => calculateCredit(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: ['credits'] });
      queryClient.invalidateQueries({ queryKey: ['credits', id] });
      queryClient.invalidateQueries({ queryKey: ['credits', id, 'schedule'] });
    },
  });
}
