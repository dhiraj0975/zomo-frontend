'use client';
import { modulesAccess } from '@/utils/allowRoles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { usePathname, useRouter } from 'next/navigation';
// local
import { useLayoutEffect } from 'react';

const Organization = () => {
  const router = useRouter();
  const pathname = usePathname();
  useLayoutEffect(() => {
    if (pathname.startsWith('/organization-admin')) {
      router.push(ORG_ROUTE.DASHBOARD);
    }
  }, [pathname, router]);

  return;
};

export default WithRole(Organization, modulesAccess.organizationAdmin);
