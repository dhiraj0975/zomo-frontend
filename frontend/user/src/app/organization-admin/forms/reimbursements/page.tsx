'use client';

import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Reimbursements = () => {
  const router = useRouter();
  useLayoutEffect(() => {
    router.replace(ORG_ROUTE.REIMBURSEMENTS_ACTIVITIES);
  }, []);
  return;
};

export default WithRole(Reimbursements,  modulesAccess.forms);
