'use client';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import ModalStyled from '@/components/Modal';
import CustomTable from '@/components/Table';
import { useTranslation } from '@/contexts/LangContext';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import React, { Fragment, useState } from 'react';
import MeasurementEditPopup from './editPopup';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _find from 'lodash/find';

const CustomTableRow = styled(TableRow)`
  .MuiTableCell-root {
    padding: 10px 10px !important;
  }
`;

export const RecentlyAddedTable = ({
  data,
  refreshList,
  onClose,
  editItem,
  Tabtype,
  bodyFeedListLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { t } = useTranslation();

  const deleteRecord = async (id: any) => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery('tracker/body-feeds/delete', {
        id: id,
      });
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList();
      }
    } catch (error) {
      return serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const editData = (data: any) => {
    editItem(data);
    onClose();
  };
  return (
    <Stack
      borderRadius={'10px'}
      bgcolor={'var(--module-card-back-color)'}
      padding={2.5}
    >
      <Typography
        variant='h3'
        fontWeight={500}
        mb={1.75}
        color='var(--theme-color)'
      >
        {t('Activity History')}
      </Typography>
      <CustomTable
        minWidth='800px'
        padding='13px 10px !important'
        textAlign={'left'}
        headerBackgroundColor='var(--module-card-back-color)'
        col={
          Tabtype == 7
            ? [
                'Date',
                'Age',
                'Weight',
                'Chest',
                'Abdominal',
                'Thigh',
                'Triceps',
                'Ss',
                'Sup',
                'Ma',
                'Action',
              ]
            : ['Date', 'Age', 'Weight', 'Chest', 'Abdominal', 'Thigh', 'Action']
        }
        minHeight='320px'
        maxHeight='320px'
        rowCount={5}
        pagination={false}
      >
        {loading || bodyFeedListLoading ? (
          <TableRowsLoader columnNum={11} rowsNum={_size(data) || 5} />
        ) : _size(data?.listdata) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={11} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(data?.listdata, (item, index) => (
            <CustomTableRow key={index}>
              <TableCell>{item?.date}</TableCell>
              <TableCell>{item?.age || '-'}</TableCell>
              <TableCell>{item?.weight || '-'}</TableCell>
              <TableCell>{item?.chest || '0.00'}</TableCell>
              <TableCell>{item?.abdominal || '0.00'}</TableCell>
              <TableCell>{item?.thigh || '0.00'}</TableCell>
              {item?.method == 7 && (
                <Fragment>
                  <TableCell>{item?.tricep || '0.00'}</TableCell>
                  <TableCell>{item?.subscapular || '0.00'}</TableCell>
                  <TableCell>{item?.suprailiac || '0.00'}</TableCell>
                  <TableCell>{item?.midaxillary || '0.00'}</TableCell>
                </Fragment>
              )}
              <TableCell>
                <Stack direction='row' spacing={1}>
                  <ActionButton
                    icon={<EditSvg />}
                    title='View'
                    mr='0'
                    onClick={() => editData(item)}
                  />
                  <ActionButton
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => deleteRecord(item?.id)}
                  />
                </Stack>
              </TableCell>
            </CustomTableRow>
          ))
        )}
      </CustomTable>
    </Stack>
  );
};

export const BodyFatChart = ({ data, bodyFeedListLoading }: any) => {
  const { t } = useTranslation();

  return (
    <Stack
      borderRadius={'10px'}
      bgcolor={'var(--module-card-back-color)'}
      padding={2.5}
      marginTop={3}
    >
      <Typography
        variant='h3'
        fontWeight={500}
        mb={1.75}
        color='var(--theme-color)'
      >
        {t('Body Fat Chart')}
      </Typography>

      <CustomTable
        minWidth='100%'
        padding='8.5px 15px !important'
        col={['Classification', 'Women', 'Men']}
        rowCount={5}
        pagination={false}
        headerBackgroundColor='var(--module-card-back-color)'
        minHeight='234px'
        maxHeight='234px'
      >
        {bodyFeedListLoading ? (
          <TableRowsLoader
            columnNum={3}
            rowsNum={_size(data?.chartData) || 5}
          />
        ) : _size(data?.chartData) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={3} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(data?.chartData, (item, index) => (
            <TableRow key={index}>
              <TableCell sx={{ padding: '8px' }}>
                {t(item?.Classification)}
              </TableCell>
              <TableCell sx={{ padding: '8px' }}>{t(item?.Women)}</TableCell>
              <TableCell sx={{ padding: '8px' }}>{t(item?.Men)}</TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Stack>
  );
};

export const BodyFat = ({ data, bodyFeedListLoading }: any) => {
  const { t } = useTranslation();

  return (
    <Stack
      borderRadius={'10px'}
      bgcolor={'var(--module-card-back-color)'}
      padding={2.5}
    >
      <Typography
        variant='h3'
        fontWeight={500}
        mb={1.75}
        color='var(--theme-color)'
      >
        {t('Body Fat')}
      </Typography>
      <CustomTable
        minWidth='100%'
        padding='13px 10px !important'
        col={['Date', '%', 'Lbs/Kgs', 'Lean Wt']}
        rowCount={5}
        pagination={false}
        headerBackgroundColor='var(--module-card-back-color)'
        minHeight='320px'
        maxHeight='320px'
      >
        {bodyFeedListLoading ? (
          <TableRowsLoader columnNum={4} rowsNum={_size(data?.fatData) || 5} />
        ) : _size(data?.fatData) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={4} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(data?.fatData, (item, index) => (
            <CustomTableRow key={index}>
              <TableCell>{item?.date}</TableCell>
              <TableCell>{item?.fatPercentage}</TableCell>
              <TableCell>{item?.bodyFat}</TableCell>
              <TableCell>{item?.leanBodyMass}</TableCell>
            </CustomTableRow>
          ))
        )}
      </CustomTable>
    </Stack>
  );
};

const RecordTableData = ({
  bodyFeedListData,
  refreshList,
  Tabtype,
  bodyFeedListLoading,
}: any) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [editListData, setEditListData] = useState(null);

  return (
    <Fragment>
      <ModalStyled
        title='Edit Measurement Entry'
        open={open}
        width={1074}
        onClose={() => setOpen(false)}
      >
        <MeasurementEditPopup
          data={editListData}
          Tabtype={Tabtype}
          onClose={() => setOpen(false)}
          refreshList={refreshList}
        />
      </ModalStyled>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 8 }}>
          {/* <Typography
            variant='h3'
            fontWeight={500}
            mb={2}
            color='var(--theme-color)'
          >
            {t('Measurements Record')}
          </Typography> */}
          <RecentlyAddedTable
            data={bodyFeedListData}
            refreshList={refreshList}
            Tabtype={Tabtype}
            onClose={() => setOpen(true)}
            bodyFeedListLoading={bodyFeedListLoading}
            editItem={(data: any) => setEditListData(data)}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <BodyFat
            data={bodyFeedListData}
            bodyFeedListLoading={bodyFeedListLoading}
          />
        </Grid>
      </Grid>
    </Fragment>
  );
};

export default RecordTableData;
