import { authService } from '@/api/auth';
import { queryKeys } from '@/utils/query-keys';
import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async ({ context }) => {
    await context.queryClient.ensureQueryData({
      queryKey: queryKeys.auth.user(),
      queryFn: authService.getCurrentUser,
    });
  },
  component: RootLayoutComponent,
  pendingComponent: () => <div className="p-6 text-2xl">Cargando...</div>,
});

function RootLayoutComponent() {
  return (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  );
}
