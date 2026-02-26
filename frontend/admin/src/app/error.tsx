'use client';

// Libraries
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';

// Common Components
import Button from '@/components/Button';

// Utils
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import { redirectToModule } from '@common/helpers/defaults';

// Hook
import useAuth from '@/contexts/useAuth';

// Icons
import WarningIcon from '@mui/icons-material/Warning';

const Wrapper = styled(Box)`
  height: 100%;

  .section {
    padding: 20px;
    justify-content: center;
    align-items: center;
    text-align: center;
    height: 100%;
    width: 100%;
  }

  svg {
    font-size: 6rem;
    fill: var(--color-text-error);
  }
`;

const ErrorBoundary = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  const router = useRouter();
  const { isAuthenticated, userRole }: number | null | any = useAuth();

  return (
    <Wrapper className='flex-column-flex-1'>
      <Box className='flex-column-flex-1'>
        <Box className='flex-column-flex-1 section'>
          <WarningIcon />
          <Typography
            variant='h2'
            color='var(--color-text-error)'
            fontSize={30}
            marginBottom={1.25}
            textTransform='none'
          >
            Oops! Something went wrong.
          </Typography>
          <Typography
            color='var(--color-text-error)'
            fontSize={18}
            marginBottom={2.5}
            lineHeight={'26px'}
            textAlign='center'
          >
            {error.message}
          </Typography>
          <Box className='flex-justify-align' gap={1.3}>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Try again'
              onClick={reset}
              backgroundColor='var(--color-text-error)'
              borderColor='var(--color-white)'
              width={100}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Back To Dashboard'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() =>
                isAuthenticated
                  ? redirectToModule(userRole, router)
                  : router.push('/login')
              }
              width={170}
            />
          </Box>
        </Box>
      </Box>
    </Wrapper>
  );
};

export default ErrorBoundary;
