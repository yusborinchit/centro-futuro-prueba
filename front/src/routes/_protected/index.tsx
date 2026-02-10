import MainContainer from '@/components/containers/main-container';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <MainContainer>
      <h3>Welcome Home!</h3>
    </MainContainer>
  );
}
