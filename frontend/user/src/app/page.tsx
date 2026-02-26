'use client';

// Libraries
import { useLayoutEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

// Utils
import ROLE from '@common/constants/roles';
import { getAccessToken, getUserMeta } from '@/utils/localStorage';
import { NULL } from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';

const LandingPage = () => {
  const router = useRouter();
  const pathname = usePathname();
  const accessToken = getAccessToken();
  const userDetails = getUserMeta();

  useLayoutEffect(() => {
    if (!pathname.startsWith('/')) return;

    if (!accessToken) {
      router.push('/login');
      return;
    }

    switch (userDetails?.role_id) {
      case ROLE.ORGANIZATION_ADMIN:
      case ROLE.CHAMPION:
        return router.push(ORG_ROUTE.DASHBOARD);
      default:
        return router.push('/dashboard');
    }
  }, []);

  return NULL;
};

export default LandingPage;
