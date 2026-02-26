import React from 'react';
import Stack from '@mui/material/Stack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import useMediaQuery from '@mui/material/useMediaQuery';

interface PortletProps {
  currentTitle: string;
  href?: string;
  customName?: string;
  isViewall?: boolean;
  onClick?: () => void;
  mb?: string;
  id?: string;
  noWrap?: boolean;
  customView?: React.ReactNode;
}

const ToolBar: React.FC<PortletProps> = ({
  currentTitle,
  href,
  customName = 'View All',
  isViewall = true,
  onClick,
  mb,
  id,
  noWrap = true,
  customView,
}: any) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <Stack
      justifyContent='space-between'
      mb={mb || { xs: 1.75, md: 3 }}
      direction={{ xs: customView ? 'column' : 'row', sm: 'row' }}
      alignItems={{ xs: customView ? 'flex-start' : 'center', sm: 'center' }}
      gap={2}
      id={id}
    >
      <Stack
        direction='row'
        alignItems='center'
        spacing={1.5}
        maxWidth={{ xs: '60%', sm: '70%', md: '70%', lg: '75%', xl: '80%' }}
      >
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
          sx={{ color: 'var(--body-text-color)' }}
          lineHeight={1.5}
          noWrap={noWrap}
          title={currentTitle}
        >
          {t(currentTitle)}
        </Typography>
      </Stack>
      {isViewall ? (
        <Link href={href || '/'} onClick={onClick}>
          <Stack direction='row' alignItems='center' spacing={1}>
            <Typography
              fontSize='0.875rem'
              color='var(--link-color)'
              whiteSpace={'nowrap'}
              lineHeight={{ xs: 1, md: 1.5 }}
              title={t(customName)}
            >
              {t(customName)}
            </Typography>
            <ArrowForwardIcon
              sx={{ color: 'var(--link-color)' }}
              fontSize='small'
            />
          </Stack>
        </Link>
      ) : customView ? (
        customView
      ) : (
        NULL
      )}
    </Stack>
  );
};

export default ToolBar;
