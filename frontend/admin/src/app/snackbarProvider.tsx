'use client';

// Libraries
import { useRef } from 'react';
import { SnackbarProvider } from 'notistack';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';
import styled from '@emotion/styled';
import { LocalizationProvider } from '@mui/x-date-pickers';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

// Utils
import { NULL } from '@common/constants/defaults';

const WhiteCloseIcon = styled(CloseIcon)`
  fill: var(--color-white);
`;

function Snackbar({ children }: { children: React.ReactNode }) {
  const notistackRef: any = useRef(NULL);

  const onClose = (key: any) => () => {
    notistackRef.current.closeSnackbar(key);
  };

  const action = (key: any) => (
    <IconButton
      className='default'
      size='small'
      aria-label='close'
      color='inherit'
      onClick={onClose(key)}
    >
      <WhiteCloseIcon fontSize='small' />
    </IconButton>
  );

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <SnackbarProvider
        ref={notistackRef}
        dense
        maxSnack={1}
        preventDuplicate
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        action={action}
      >
        {children}
      </SnackbarProvider>
    </LocalizationProvider>
  );
}

export default Snackbar;
