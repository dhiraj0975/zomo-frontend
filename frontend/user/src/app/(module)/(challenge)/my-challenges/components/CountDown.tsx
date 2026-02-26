import Typography from '@mui/material/Typography';
import React, { useEffect, useState } from 'react';

interface CountdownProps {
  initialSeconds: number;
  liveTime: (time: number) => void;
  size?: any;
  weight?: any;
  timeRreQuired?: any;
}

const Countdown: React.FC<CountdownProps> = ({
  initialSeconds,
  liveTime,
  size,
  weight,
  timeRreQuired,
}) => {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds > 0) {
      const intervalId = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [seconds]);

  // 🛠 Only call liveTime when seconds change
  useEffect(() => {
    liveTime(seconds);
  }, [seconds]);

  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const remainingSeconds = secs % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}:${String(remainingSeconds).padStart(2, '0')}`;
  };

  return (
    <Typography component={'span'} fontSize={size} fontWeight={weight}>
      {formatTime(seconds)}
    </Typography>
  );
};

export default Countdown;
