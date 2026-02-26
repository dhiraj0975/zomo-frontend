// Libraries
import { useLayoutEffect, useState } from 'react';
import _includes from 'lodash/includes';

// Hook
import useAuth from '@/contexts/useAuth';

// Utils
import { NULL } from '@common/constants/defaults';
import ErrorPage from '@/app/(module)/ErrorPage/page';
import { getActivePlugins } from './localStorage';
import { RootState, useSelector } from '@/redux/store';

const WithRole = (
  WrappedComponent: any,
  allowedRoles: number[],
  plugin?: string
) => {
  const WithRoleComponent = (props: any) => {
    const { userRole }: number | null | any = useAuth();
    const { companySettings } = useSelector(
      (state: RootState) => state.commonSlice
    );
    const [role, setRole] = useState<number | null>(NULL);
    const activeplugin = getActivePlugins();

    useLayoutEffect(() => {
      const checkRole = async () => {
        if (_includes(allowedRoles, userRole)) setRole(userRole);
      };

      checkRole();
    }, []);

    if (
      role === NULL ||
      (plugin && !_includes(activeplugin, plugin)) ||
      (plugin === 'Hra' && companySettings?.is_emo_health_asssessments === 0) ||
      (plugin === 'Census' && companySettings?.is_census_custom_fields === 0)
    ) {
      return <ErrorPage />;
    }

    return <WrappedComponent {...props} />;
  };

  return WithRoleComponent;
};

export default WithRole;
