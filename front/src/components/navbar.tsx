import { useAuth } from '@/hooks/use-auth';
import { Link, useNavigate } from '@tanstack/react-router';
import MainContainer from './containers/main-container';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logoutMutation } = useAuth();

  return (
    <header className="bg-card border-b">
      <MainContainer
        as="nav"
        className="flex items-center justify-between gap-4 py-4"
      >
        <div className="flex items-center gap-4">
          <Link to="/" className="[&.active]:font-bold">
            Home
          </Link>
          <Link to="/about" className="[&.active]:font-bold">
            About
          </Link>
        </div>
        <div>
          {isAuthenticated ? (
            <>
              <p>{user?.name}</p>
              <button
                onClick={async () => {
                  await logoutMutation.mutateAsync();
                  navigate({ to: '/login' });
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="[&.active]:font-bold">
              Login
            </Link>
          )}
        </div>
      </MainContainer>
    </header>
  );
}
