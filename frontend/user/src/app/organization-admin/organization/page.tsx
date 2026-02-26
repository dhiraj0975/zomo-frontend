'use client';
import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useRouter } from 'next/navigation';
// local
import { useLayoutEffect } from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Organization = () => {
  const router = useRouter();
  useLayoutEffect(() => {
    router.push(ORG_ROUTE.DASHBOARD);
  }, [router]);

  return;
};

export default WithRole(Organization, modulesAccess.organization);
