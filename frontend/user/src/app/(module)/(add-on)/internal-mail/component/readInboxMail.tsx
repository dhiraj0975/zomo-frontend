import IconButtonStyled from '@/components/IconButton';
import Under_dev from '@/components/under_dev';
import Button from '@mui/material/Button';
import React from 'react';

const ReadInboxMail = ({ backButton, data }: any) => {
  return (
    <div>
      <Button onClick={backButton}>Back</Button>
      <Under_dev />
    </div>
  );
};

export default ReadInboxMail;
