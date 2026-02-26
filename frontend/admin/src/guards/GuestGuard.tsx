// Libraries
import useAuth from '@/contexts/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLayoutEffect } from 'react';

// Common Components
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import { redirectToModule } from '@common/helpers/defaults';
import { NULL } from '@common/constants/defaults';

export const GuestGuard = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { isAuthenticated, isInitialized, userRole } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect');
  const previousRole = searchParams.get('role');

  useLayoutEffect(() => {
    if (!isInitialized || !isAuthenticated) return;

    if (redirectUrl && userRole === Number(previousRole || 0))
      return router.push(redirectUrl);

    redirectToModule(userRole, router);
  }, [isAuthenticated, isInitialized, userRole, redirectUrl, router]);

  if (!isInitialized) return <LoadingScreen />;

  if (isAuthenticated) return NULL; // Prevent rendering children while redirecting

  return children;
};
