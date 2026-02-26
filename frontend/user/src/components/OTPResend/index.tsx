import { useRef } from 'react';
import Typography from '@mui/material/Typography';
import { useErrorToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import React, { useEffect, useState } from 'react';

const Countdown = () => {
  const [seconds, setSeconds] = useState(3);
  const timerRef: any = useRef(null);

  const [showResendBtn, setShowResendBtn] = useState(false);
  const [showAlert, setshowAlert] = useState(false);
  const SuccessToast = useErrorToast('success');
  const [VerifyROTP, setVerifyROTP] = useState('');

  useEffect(() => {
    if (seconds === 0) return;

    const tick = () => {
      setSeconds((prevSeconds) => (prevSeconds > 0 ? prevSeconds - 1 : 0));
    };

    timerRef.current = setTimeout(tick, 1000);

    return () => clearTimeout(timerRef.current); // Cleanup the timeout
  }, [seconds]); // Effect only depends on `seconds` to update every second

  const restartCount = () => {
    setSeconds(5);
    setShowResendBtn(false);
    setshowAlert(true);
    const val = Math.floor(1000 + Math.random() * 9000);
    setVerifyROTP(val.toString());
  };

  useEffect(() => {
    if (seconds <= 0) {
      setShowResendBtn(true);
    }
  }, [seconds]);

  return (
    <div>
      {showResendBtn ? (
        <Box
          display='flex'
          justifyContent='center'
          id='ResendBtn'
          sx={{
            cursor: 'pointer',
          }}
        >
          <Typography
            textAlign='center'
            onClick={restartCount}
            variant='body2'
            color='#fff'
            sx={{
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Resend OTP
          </Typography>
        </Box>
      ) : (
        <Typography textAlign='center' id='counter' variant='body2'>
          Resend OTP in 0:{seconds < 10 ? `0${seconds}` : seconds} Sec
          {showAlert && (
            <Alert severity='success'>
              OTP Re-Sent : Kindly check your E-mail
            </Alert>
          )}
        </Typography>
      )}
    </div>
  );
};

export default Countdown;
