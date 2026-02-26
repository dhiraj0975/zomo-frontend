// Libraries
import useAuth from '@/contexts/useAuth';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLayoutEffect } from 'react';

// Common Components
import LoadingScreen from '@/components/LoadingScreen';

// Utils
import ROLE from '@common/constants/roles';
import { NULL } from '@common/constants/defaults';
import {
  NAVBAR_ROUTE,
  ORG_ROUTE,
  BROKER_ADMIN_ROUTE,
} from '@/utils/routeConstant';

export const GuestGuard = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { isAuthenticated, isInitialized, userRole } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get('redirect');

  useLayoutEffect(() => {
    if (!isInitialized || !isAuthenticated) return;

    if (redirectUrl) {
      router.push(redirectUrl);
      return;
    }

    switch (userRole) {
      case ROLE.ORGANIZATION_ADMIN:
      case ROLE.CHAMPION:
        router.push(ORG_ROUTE.DASHBOARD);
        break;
      case ROLE.BROKER_ADMIN:
      case ROLE.BROKER:
      case ROLE.REGIONAL_ADMIN:
        router.push(BROKER_ADMIN_ROUTE.DASHBOARD);
        break;
      default:
        router.push(NAVBAR_ROUTE.DASHBOARD);
    }
  }, [isAuthenticated, isInitialized, userRole, redirectUrl, router]);

  if (!isInitialized) {
    return <LoadingScreen />;
  }

  if (isAuthenticated) {
    return NULL; // Prevent rendering children while redirecting
  }

  return children;
};
