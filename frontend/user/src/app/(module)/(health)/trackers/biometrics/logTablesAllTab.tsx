'use client';
import CustomTable from '@/components/Table';
import { DeleteSvg } from '@/images/module';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import React, { Fragment, useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import ActionButton from '@/components/Table/actionButton';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { DATA_NOT_FOUND, UNDEFINED } from '@common/constants/defaults';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import _size from 'lodash/size';
import _split from 'lodash/split';
import { handleDataColor } from '@common/helpers/colors';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useTranslation } from '@/contexts/LangContext';

const CustomTableRow = styled(TableRow)`
  .MuiTableRow-root {
    padding: 8px 12px !important;
    max-height: 420px;
  }
  .MuiTableCell-root {
    padding: 8px 8px !important;
  }
`;

const LogTablesBiometrics = ({
  listData,
  refreshList,
  apiLoding,
  tabId,
}: any) => {
  const { t } = useTranslation();
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [loading, setLoading] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteRowid, setDeleteRow] = useState(null);

  const handleDelete = async (id: any) => {
    setLoading(true);
    try {
      const response = await getListQuery('tracker/biometrics/delete', {
        id: id,
      });
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setLoading(false);
        setDeleteOpen(false);
        refreshList();
      } else {
        errorToast(response?.data?.message);
        setDeleteOpen(false);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      setDeleteOpen(false);
      return serverErrorToast(error);
    }
  };

  const handleDeleteOpen = (item: any) => {
    setDeleteRow(item);
    setDeleteOpen(true);
  };

  const handleClose = () => {
    setDeleteOpen(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteOpen}
        loading={loading}
        toggle={handleClose}
        deleteRecord={() => handleDelete(deleteRowid)}
        content='Are you sure that you want to delete this record?'
      />
      <Stack mt={{ xs: 2, md: 3 }}>
        <CustomTable
          minWidth='400px'
          padding='8px 8px !important'
          headerBackgroundColor='var(--module-card-back-color)'
          borderBottom='1px solid var(--border-color)'
          col={
            tabId === 'weight'
              ? ['Date', 'Weight', 'BMI', 'Action']
              : tabId === 'blood_pressure'
              ? ['Date', 'Systolic', 'Diastolic', 'Action']
              : tabId === 'blood_glucose'
              ? ['Date', 'F / R', 'Time', 'Glu', 'Medi', 'Action']
              : tabId === 'cholesterol' && [
                  'Date',
                  'Total',
                  'HDL',
                  'LDL',
                  'Tri',
                  'Action',
                ]
          }
          pagination={false}
          maxHeight='395px'
        >
          {apiLoding ? (
            <TableRowsLoader
              columnNum={
                tabId === 'weight'
                  ? 4
                  : tabId === 'blood_pressure'
                  ? 4
                  : tabId === 'cholesterol'
                  ? 6
                  : 7
              }
              rowsNum={_size(listData) || 5}
            />
          ) : _size(listData) === 0 ? (
            <TableRow>
              <TableCell
                component='th'
                scope='row'
                colSpan={
                  tabId === 'weight'
                    ? 4
                    : tabId === 'blood_pressure'
                    ? 4
                    : tabId === 'cholesterol'
                    ? 6
                    : 7
                }
                align='center'
              >
                {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
              </TableCell>
            </TableRow>
          ) : tabId === 'weight' ? (
            _map(listData, (item, index) => (
              <CustomTableRow key={index}>
                <TableCell>{item?.date}</TableCell>
                <TableCell>
                  {item?.weight} {t('Lbs')}
                </TableCell>
                <TableCell>
                  <Typography color={handleDataColor(item?.bmi, '', tabId)}>
                    {item?.bmi}
                  </Typography>
                </TableCell>
                <TableCell align='center' width='1%'>
                  {item?.id && item?.id != UNDEFINED ? (
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        handleDeleteOpen(item?.id);
                      }}
                    />
                  ) : null}
                </TableCell>
              </CustomTableRow>
            ))
          ) : tabId === 'blood_pressure' ? (
            _map(listData, (item, index) => (
              <CustomTableRow key={index}>
                <TableCell>{item?.date}</TableCell>
                <TableCell>
                  <Typography
                    color={handleDataColor(item?.systolic, 'systolic', tabId)}
                  >
                    {item?.systolic}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    color={handleDataColor(item?.diastolic, 'diastolic', tabId)}
                  >
                    {item?.diastolic}
                  </Typography>
                </TableCell>
                <TableCell align='center' width='1%'>
                  {item?.id && item?.id != UNDEFINED ? (
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        handleDeleteOpen(item?.id);
                      }}
                    />
                  ) : null}
                </TableCell>
              </CustomTableRow>
            ))
          ) : tabId === 'cholesterol' ? (
            _map(listData, (item, index) => (
              <CustomTableRow key={index}>
                <TableCell>{item?.date}</TableCell>
                <TableCell align='center'>
                  <Typography
                    color={handleDataColor(item?.chol_total, 'total', tabId)}
                  >
                    {item?.chol_total}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography color={handleDataColor(item?.hdl, 'hdl', tabId)}>
                    {item?.hdl}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography color={handleDataColor(item?.ldl, 'ldl', tabId)}>
                    {item?.ldl}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    color={handleDataColor(
                      item?.triglycerides,
                      'triglycerides',
                      tabId
                    )}
                  >
                    {item?.triglycerides}
                  </Typography>
                </TableCell>
                <TableCell align='center' width='1%'>
                  {item?.id && item?.id != UNDEFINED ? (
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        handleDeleteOpen(item?.id);
                      }}
                    />
                  ) : null}
                </TableCell>
              </CustomTableRow>
            ))
          ) : (
            _map(listData, (item, index) => (
              <CustomTableRow key={index}>
                <TableCell>{item?.date}</TableCell>
                <TableCell>{t(item?.glucose_type)}</TableCell>
                <TableCell>
                  {_split(item?.glucose_time, ' ', 1)[0] +
                    ' ' +
                    t(_split(item?.glucose_time, ' ', 2)[1] ?? '')}
                </TableCell>
                <TableCell>
                  <Typography
                    color={handleDataColor(
                      item?.glucose,
                      item?.glucose_type,
                      tabId
                    )}
                  >
                    {item?.glucose}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography
                    color={handleDataColor(
                      item?.medication,
                      item?.glucose_type,
                      tabId
                    )}
                  >
                    {item?.medication || '-'}
                  </Typography>
                </TableCell>
                <TableCell align='center' width='1%'>
                  {item?.id && item?.id != UNDEFINED ? (
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        handleDeleteOpen(item?.id);
                      }}
                    />
                  ) : null}
                </TableCell>
              </CustomTableRow>
            ))
          )}
        </CustomTable>
      </Stack>
    </Fragment>
  );
};

export default LogTablesBiometrics;
