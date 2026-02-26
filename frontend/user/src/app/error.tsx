'use client';

// Libraries
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Common Components
import Button from '@/components/Button';

// Utils
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';

// Icons
import { useRouter } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { checkRole } from '@common/helpers/defaults';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

const ErrorBoundary = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  const router = useRouter();
  const { isAuthenticated, userRole } = useAuth();
  return (
    <Stack
      justifyContent='center'
      alignItems='center'
      gap={3}
      height={'100vh'}
      padding={2}
      sx={{
        svg: {
          maxWidth: '30rem',
          maxHeight: '30rem',
          width: '100%',
          height: '100%',
        },
      }}
    >
      <NoDataFoundSvg line1='Something' line2='Went Wrong' />
      <Typography
        color='var(--error-text-color)'
        variant='body2'
        fontWeight={500}
        textAlign='center'
      >
        {error.message}
      </Typography>
      <Stack direction={'row'} gap={2}>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Try again'
          onClick={reset}
          backgroundColor='var(--error-text-color)'
          borderColor='var(--white-color)'
          width={'fit-content'}
          mb={15}
        />
        <Button
          type={BUTTON_TYPE.BUTTON}
          text='Go Back To Dashboard'
          onClick={() =>
            checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
              ? router.push(ORG_ROUTE.DASHBOARD)
              : router.push('/dashboard')
          }
          width={'fit-content'}
        />
      </Stack>
    </Stack>
  );
};

export default ErrorBoundary;
