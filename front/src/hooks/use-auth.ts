import { authService } from '@/api/auth';
import { queryKeys } from '@/utils/query-keys';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

export function useAuth() {
  const queryClient = useQueryClient();

  const userQuery = useQuery({
    queryKey: queryKeys.auth.user(),
    queryFn: authService.getCurrentUser,
    staleTime: Infinity,
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: ({ data: user }) => {
      queryClient.setQueryData(queryKeys.auth.user(), user);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.cancelQueries({ queryKey: queryKeys.auth.user() });
      queryClient.setQueryData(queryKeys.auth.user(), null);
    },
  });

  return {
    user: userQuery.data,
    isLoading: userQuery.isLoading,
    isAuthenticated: !!userQuery.data,
    loginMutation,
    logoutMutation,
  };
}
