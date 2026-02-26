import React from 'react';
import Stack from '@mui/material/Stack';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
interface PortletProps {
  currentTitle: string;
  fontSize?: string;
  textColor?: string;
  mb?: string | number;
}

const ToolBar: React.FC<PortletProps> = ({
  currentTitle,
  fontSize,
  textColor,
  mb,
}) => {
  const { t } = useTranslation();
  return (
    <Stack direction='row' alignItems='center' spacing={2} mb={mb || 3}>
      <Stack
        sx={{
          minWidth: '8px',
          height: '38px',
          borderRadius: '3px',
          backgroundColor: 'var(--heading-opacity)',
          ':hover': {
            backgroundColor: 'var(--heading-color)',
          },
        }}
      ></Stack>
      <Typography
        variant='h3'
        fontWeight={500}
        sx={{
          fontSize: fontSize,
          color: textColor,
        }}
      >
        {t(currentTitle)}
      </Typography>
    </Stack>
  );
};

export default ToolBar;
