import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import React from 'react';

const ModuleNameTitle = (props: any) => {
  const { t } = useTranslation();
  return (
    <Typography
      variant='h2'
      fontWeight={500}
      color={'var(--theme-color)'}
      mt={2}
      mb={2}
    >
      {t(props?.title)}
    </Typography>
  );
};

export default ModuleNameTitle;
