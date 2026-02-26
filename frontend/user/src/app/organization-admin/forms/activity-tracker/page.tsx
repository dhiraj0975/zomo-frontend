'use client';

import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Activity_Tracker = () => {
  const router = useRouter();
  useLayoutEffect(() => {
    router.replace(ORG_ROUTE.ACTIVITIES);
  }, []);
  return;
};

export default WithRole(Activity_Tracker, modulesAccess.forms);
