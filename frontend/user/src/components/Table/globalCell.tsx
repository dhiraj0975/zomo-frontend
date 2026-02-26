import React from 'react';
import PublicIcon from '@mui/icons-material/Public';
import { NULL } from '@common/constants/defaults';

const GlobalCell = ({
  text,
  condition,
}: {
  text: string;
  condition: boolean;
}) => {
  return (
    <span>
      {text}
      {condition ? (
        <PublicIcon
          sx={{
            fontSize: '1.25rem',
            verticalAlign: 'middle',
            marginLeft: 0.5,
            color: 'var(--icon-color)',
          }}
        />
      ) : (
        NULL
      )}
    </span>
  );
};

export default GlobalCell;
