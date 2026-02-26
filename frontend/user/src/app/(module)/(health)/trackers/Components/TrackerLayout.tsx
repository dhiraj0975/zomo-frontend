import CardStyled from '@/components/Card';
import _map from 'lodash/map';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import { Fragment } from 'react';
import { Stack } from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';

const TrackerLayout = ({
  pageTitle,
  pageFilter,
  pageTabs,
  addForm,
  logTitle,
  logGraph,
  logTable,
  IncardTitle = 'Graph',
  infoText,
}: {
  pageTitle?: string;
  pageTabs?: any;
  pageFilter?: any;
  addForm: any;
  logTitle?: string;
  logGraph: any;
  logTable: any;
  IncardTitle?: string;
  infoText?: any;
}) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <Grid container spacing={{ xs: 2, md: 3 }} marginBottom='0px'>
        {pageTitle && (
          <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }}>
            <Typography
              variant='h3'
              fontWeight={500}
              color='var(--theme-color)'
            >
              {t(pageTitle || '')}
            </Typography>
          </Grid>
        )}
        {pageFilter && (
          <Grid
            size={{ xs: 12, sm: 6, md: 6, lg: 6 }}
            className='flex-align-justify-right'
          >
            {pageFilter}
          </Grid>
        )}
      </Grid>
      {pageTabs}
      {infoText && (
        <Stack direction='row' alignItems='center' mb={3} gap={1}>
          <InfoIcon
            sx={{
              fontSize: '1.75rem',
              fill: 'var(--theme-color)',
              marginBottom: '4px',
            }}
          />{' '}
          <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
            {infoText}.
          </Typography>
        </Stack>
      )}
      <Grid container spacing={{ xs: 2, md: 3 }} mt={2}>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled
            height='100%'
            mb='0px'
            IncardTitle={'Add New'}
            IncardTitleColor='var(--theme-color)'
            backgroundColor='var(--module-card-back-color)'
            boxShadow='none'
          >
            {addForm}
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled
            height='100%'
            IncardTitle={IncardTitle}
            IncardTitleColor='var(--theme-color)'
            mb='0px'
            boxShadow='none'
            backgroundColor='var(--module-card-back-color)'
          >
            {logGraph}
          </CardStyled>
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <CardStyled
            height='100%'
            IncardTitleColor='var(--theme-color)'
            mb='0px'
            boxShadow='none'
            p='0px'
            backgroundColor='var(--module-card-back-color)'
          >
            <Typography
              variant='h3'
              fontWeight={500}
              color='var(--theme-color)'
              padding='1.25rem 1.25rem 0px 1.25rem'
            >
              {t(logTitle || 'Activity History')}
            </Typography>
            {logTable}
          </CardStyled>
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default TrackerLayout;
