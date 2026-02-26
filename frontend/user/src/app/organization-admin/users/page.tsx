'use client';

import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Users = () => {
  const router = useRouter();

  useLayoutEffect(() => {
    router.push(ORG_ROUTE.ALL_USERS);
  }, []);

  return;
};

export default WithRole(Users, modulesAccess.users.surveyPopup);
