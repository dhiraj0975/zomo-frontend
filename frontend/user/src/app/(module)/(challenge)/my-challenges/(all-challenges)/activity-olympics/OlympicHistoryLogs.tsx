'use client';

// Libraries
import { Fragment } from 'react';
import React, { useState } from 'react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Box from '@mui/material/Box';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Grid from '@mui/material/Grid';
import DeleteIcon from '@mui/icons-material/Delete';
import Avatar from '@mui/material/Avatar';

// Common Components
import CardStyled from '@/components/Card';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Images
import { DeleteChallengeSvg } from '@/images/module/challenges';

// Styles
import Typography from '@mui/material/Typography';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { DATA_NOT_FOUND } from '@common/constants/defaults';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

const OlympicHistoryLogs = ({ data, refreshList }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const [open, setOpen] = useState(false);
  const [deletedItem, setDeletedItem] = useState('');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const LogData = data?.data?.acactivity;
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const InfoItem = ({ label, value, color }: any) => (
    <Fragment>
      <Grid size={{ xs: 4 }}>
        <Typography variant='caption' fontWeight={500} mb={1}>
          {t(label)}
        </Typography>
      </Grid>
      <Grid size={{ xs: 8 }}>
        <Typography variant='caption' fontWeight={400} mb={1} color={color}>
          {value}
        </Typography>
      </Grid>
    </Fragment>
  );
  const performDelete: any = (id: any) => {
    setDeletedItem(id);
    setOpen(true);
  };

  const handleDeleterecord: any = async () => {
    setLoading(true);
    try {
      const response = await getListQuery('/challenge/ac-olympic-data/delete', {
        id: deletedItem,
        user_id: user?.id,
      });
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setLoading(false);
        setOpen(false);
        refreshList();
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={open}
        deleteRecord={() => {
          handleDeleterecord();
        }}
        toggle={() => {
          setOpen(false);
          setLoading(false);
        }}
        loading={loading}
        content='Are you sure you want to delete this record?'
      />
      {_isEmpty(LogData) ? (
        <Box>
          <Typography variant='body1' color='initial' textAlign='center' mt={3}>
            {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
          </Typography>
        </Box>
      ) : loading ? (
        <TableRowsLoader columnNum={1} rowsNum={5} />
      ) : (
        _map(LogData, (item: any, index: number) => {
          return (
            <CardStyled
              backgroundColor='var(--card-background-color)'
              mb={16}
              p='16px'
              boxShadow='none'
              key={index}
            >
              <Grid container spacing={2} alignItems='center'>
                <Grid
                  container
                  size={{ xs: 10 }}
                  spacing={item?.remain > 0 ? 0 : 1}
                >
                  <InfoItem
                    label='Category'
                    value={item?.challengeactivity?.activity_name}
                    color='var(--module-card-light-text-color)'
                  />
                  <InfoItem
                    label='Activity'
                    value={t(item?.activity_cus_desc)}
                    color='var(--module-card-light-text-color)'
                  />
                  <InfoItem
                    label='Time'
                    value={`${item?.minutes} ${t('Minutes')}`}
                    color='var(--module-card-light-text-color)'
                  />
                  {item?.remain > 0 && (
                    <InfoItem
                      label='Remaining'
                      value={`${item?.remain} ${t('Minutes More Required')}`}
                      color='var(--module-card-light-text-color)'
                    />
                  )}
                </Grid>
                <Grid size={{ xs: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: fieldDisable
                        ? 'var(--back-button-color)'
                        : 'var(--disable-button-color)',
                      cursor: 'pointer',
                      pointerEvents: fieldDisable ? 'none' : 'auto',
                    }}
                    onClick={() => {
                      performDelete(item?.id);
                    }}
                  >
                    <DeleteIcon
                      sx={{
                        color: '#FFFFFF',
                        width: '16px',
                      }}
                    />
                  </Avatar>
                </Grid>
              </Grid>
            </CardStyled>
          );
        })
      )}
    </Fragment>
  );
};

export default OlympicHistoryLogs;
