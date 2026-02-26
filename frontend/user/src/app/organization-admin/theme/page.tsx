'use client';

import { ORG_ROUTE } from '@/utils/routeConstant';
import WithRole from '@/utils/withRole';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { modulesAccess } from '@/utils/allowRoles';

const Theme = () => {
  const router = useRouter();

  useLayoutEffect(() => {
    router.push(ORG_ROUTE.THEME_SETTING);
  }, []);

  return;
};

export default WithRole(Theme, modulesAccess.theme.themeSettings);
