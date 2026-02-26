import React from 'react';

type Props = {
  milliseconds: number;
};

const FormatTime: React.FC<Props> = ({ milliseconds }) => {
  const hours = Math.floor(milliseconds / 3600000);
  const minutes = Math.floor((milliseconds % 3600000) / 60000);
  const seconds = Math.floor((milliseconds % 60000) / 1000);

  const formattedTime = `${hours}:${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`;

  return <div>{formattedTime}</div>;
};

export default FormatTime;
