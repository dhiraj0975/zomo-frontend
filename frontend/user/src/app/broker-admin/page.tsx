'use client';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { usePathname, useRouter } from 'next/navigation';
// local
import { useLayoutEffect } from 'react';

const Broker = () => {
  const router = useRouter();
  const pathname = usePathname();
  useLayoutEffect(() => {
    if (pathname.startsWith('/broker')) {
      router.push(BROKER_ADMIN_ROUTE.DASHBOARD);
    }
  }, [pathname, router]);

  return;
};

export default WithRole(Broker, brokerAdminModulesAccess.brokerAdmin);
