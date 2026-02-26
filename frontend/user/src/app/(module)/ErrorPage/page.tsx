'use client';

import Button from '@/components/Button';
import useAuth from '@/contexts/useAuth';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useRouter } from 'next/navigation';
import { ErrorPageSvg } from './svg';
import CardStyled from '@/components/Card';
import Stack from '@mui/material/Stack';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { checkRole } from '@common/helpers/defaults';

const ErrorPage = () => {
  const router = useRouter();
  const { isAuthenticated, userRole } = useAuth();
  return (
    <CardStyled>
      <Stack justifyContent='center' alignItems='center'>
        <ErrorPageSvg fillColor='var(--theme-color)' />
        <Button
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Go Back To Dashboard'
          onClick={() =>
            isAuthenticated
              ? checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
                ? router.push(ORG_ROUTE.DASHBOARD)
                : router.push('/dashboard')
              : router.push('/login')
          }
          width={196}
        />
      </Stack>
    </CardStyled>
  );
};

export default ErrorPage;
