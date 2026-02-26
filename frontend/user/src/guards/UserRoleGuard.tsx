import useAuth from '@/contexts/useAuth';
import { checkRole } from '@common/helpers/defaults';
import ROLE from '@common/constants/roles';
import { notFound, usePathname } from 'next/navigation';
import { PropsWithChildren, useEffect } from 'react';

const UserRoleGuard = ({ children }: PropsWithChildren) => {
  const { userRole } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (
      pathname.startsWith('/organization-admin') &&
      checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole)
    ) {
      return notFound();
    }
    if (
      pathname.startsWith('/dashboard') &&
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
    ) {
      return notFound();
    }
  }, [userRole, pathname]);

  return children;
};

export default UserRoleGuard;
