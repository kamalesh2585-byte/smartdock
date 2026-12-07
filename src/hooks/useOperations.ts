import { useQuery, useQueryClient } from '@tanstack/react-query';
import { operations } from '../services/operations';
export function useOperations() {
  return useQuery({
    queryKey: ['operations'],
    queryFn: operations.snapshot,
    staleTime: 30000,
  });
}
export function useRefresh() {
  const client = useQueryClient();
  return () => client.invalidateQueries({ queryKey: ['operations'] });
}
