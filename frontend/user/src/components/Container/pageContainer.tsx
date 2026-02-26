import React, { Fragment, PropsWithChildren } from 'react';
import CardStyled from '../Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import { getActivePlugins } from '@/utils/localStorage';
import _includes from 'lodash/includes';
import Meta from '@/utils/meta';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import ZomoLoadingScreen from '../Zomo_Loading';
import ErrorPage from '@/app/(module)/ErrorPage/page';

const PageContainer = ({
  children,
  moduleTitle,
  pageTitle,
  inCardTitle,
  action,
  loading,
  plugin, //  for active plugin
  startIcon,
  error,
  metaTitle,
  padding,
}: PropsWithChildren<{
  moduleTitle: string;
  pageTitle: string;
  action?: React.ReactNode;
  loading?: boolean;
  plugin?: string;
  startIcon?: React.ReactNode;
  error?: React.ReactNode;
  inCardTitle?: string;
  metaTitle?: string;
  padding?: string;
}>) => {
  const { t } = useTranslation();
  const activeplugin = getActivePlugins();

  if (plugin && !_includes(activeplugin, plugin)) {
    return <ErrorPage />;
  }
  return (
    <Fragment>
      <Meta
        title={metaTitle || pageTitle || inCardTitle || moduleTitle || ''}
        description=''
      />
      {(moduleTitle || pageTitle) && (
        <Stack direction={'row'} alignItems={'center'}>
          {startIcon}
          <Typography
            variant='h2'
            fontWeight={500}
            color={'var(--theme-color)'}
            mt={2}
            mb={2}
          >
            {`${t(moduleTitle)}${moduleTitle && pageTitle && ' - '}${t(
              pageTitle
            )}`}
          </Typography>
        </Stack>
      )}
      <CardStyled p={padding}>
        {loading ? (
          <ZomoLoadingScreen />
        ) : error ? (
          error
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {(inCardTitle || action) && (
              <Stack
                direction={'row'}
                justifyContent={inCardTitle ? 'space-between' : 'end'}
              >
                {inCardTitle && (
                  <Typography
                    variant='h3'
                    fontWeight={500}
                    color={'var(--theme-color)'}
                  >
                    {t(inCardTitle)}
                  </Typography>
                )}
                {action}
              </Stack>
            )}
            {children}
          </Box>
        )}
      </CardStyled>
    </Fragment>
  );
};

export default PageContainer;
