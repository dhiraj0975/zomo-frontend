'use client';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';

import { PassKeyVerifySvg } from '@/images/login';

const TwoFAPassKey = ({ formik, showOtpStep }: any) => {
  return (
    <Box
      sx={{
        minHeight: { xs: showOtpStep ? '230px' : '320px', md: '500px' },
      }}
    >
      <Stack>
        <Box justifyItems={'center'}>
          <Box
            sx={{
              maxWidth: '322px',
              width: '100%',
              maxHeight: '354px',
              height: 'auto',
            }}
          >
            <PassKeyVerifySvg />
          </Box>
        </Box>

        {!showOtpStep ? (
          <Typography fontSize='1rem' color='#D6E4E7' lineHeight={2} mb={2}>
            With passkeys you can now use your fingerprint, face, or screen lock
            to <br />
            verify it’s really you.
          </Typography>
        ) : null}

        {!showOtpStep ? (
          <Box>
            <Typography fontSize='1rem' color='#D6E4E7' lineHeight={2} mb={2}>
              Only create a passkey if this is your device.
            </Typography>
          </Box>
        ) : null}

        {showOtpStep ? (
          <Stack>
            <Typography fontSize='1rem' color='#D6E4E7' lineHeight={2} mb={2}>
              You can now use your fingerprint, face, or screen lock to verify
              it’s you
            </Typography>
          </Stack>
        ) : null}
      </Stack>
    </Box>
  );
};

export default TwoFAPassKey;
