'use client';

// Libraries
import { ReactNode, useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';

// Common Components
import Button from '@/components/Button';

// Utils
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

// Icons
import WarningIcon from '@mui/icons-material/Warning';

interface ErrorBoundaryProps {
  children: ReactNode;
}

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

const ErrorBoundary = ({ children }: ErrorBoundaryProps) => {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [errorInfo, setErrorInfo] = useState<string | null>(null);

  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      event.preventDefault(); // Prevent default browser error handling
      setError(event.error);
      setErrorInfo(event.error?.stack || 'No stack trace available'); // Capture stack trace
      setHasError(true);
    };

    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, []);

  if (hasError) {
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
              lineHeight={'26px'}
              textAlign='center'
              marginBottom={2.5}
            >
              {error?.message}
            </Typography>
            <Typography
              color='var(--color-text-error)'
              fontSize={18}
              lineHeight={'26px'}
              textAlign='center'
              marginBottom={2.5}
            >
              {errorInfo}
            </Typography>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Try again?'
              onClick={() => {
                setHasError(false);
                window.location.reload();
              }}
              backgroundColor='var(--color-text-error)'
              borderColor='var(--color-white)'
              width={100}
              marginBottom={15}
            />
          </Box>
        </Box>
      </Wrapper>
    );
  }

  return children;
};

export default ErrorBoundary;
