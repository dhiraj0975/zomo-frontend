'use client';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';

const timeStringToSeconds = (timeStr: string): number => {
  const [hours, minutes, seconds] = _map(timeStr.split(':'), (val) => {
    const num = Number(val);
    return isNaN(num) ? 0 : num;
  });
  return (hours ?? 0) * 3600 + (minutes ?? 0) * 60 + (seconds ?? 0);
};

export const RemainingTimeProgress = (
  timeCompleted: string,
  timeRequired: string
): number => {
  const completed = timeStringToSeconds(timeCompleted);
  const required = timeStringToSeconds(timeRequired);

  if (required === 0) return 0;

  return Math.min((completed / required) * 100, 100);
};

export const LiveRunningTimeProgress = (
  timeCompleted?: string,
  timeRemaining?: string
): number => {
  const completed = timeCompleted ? timeStringToSeconds(timeCompleted) : 0;
  const total =
    completed + (timeRemaining ? timeStringToSeconds(timeRemaining) : 0);

  const [progress, setProgress] = useState(() =>
    total > 0 ? Math.min((completed / total) * 100, 100) : 0
  );

  useEffect(() => {
    if (total === 0) return;

    const start = Date.now() / 1000;
    const interval = setInterval(() => {
      const elapsed = Date.now() / 1000 - start + completed;
      const percent = Math.min((elapsed / total) * 100, 100);
      setProgress(percent);
    }, 1000);

    return () => clearInterval(interval);
  }, [completed, total]);

  return progress;
};
