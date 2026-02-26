import { useTranslation } from '@/contexts/LangContext';
import React from 'react';

const DurationInMin = ({ sec, duration }: any) => {
  const hours = Math.floor(sec / 3600);
  const minutes = Math.floor((sec / 60) % 60);
  const seconds = sec % 60;
  const { t } = useTranslation();
  const durationText =
    (hours !== 0 ? `${hours} ${t('Hour')}` : '') +
    (minutes !== 0 ? ` ${minutes} ${t('min')}` : '') +
    (hours === 0 && minutes === 0 ? `${seconds} ${t('Sec')}` : '');

  return (
    <div>
      {duration && 'Duration :'} {durationText}
    </div>
  );
};

export default DurationInMin;
