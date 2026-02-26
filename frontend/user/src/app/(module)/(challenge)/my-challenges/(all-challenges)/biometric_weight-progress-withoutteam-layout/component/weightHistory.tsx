import { useApiQueries } from '@/api';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg } from '@/images/module';
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import React, { useState } from 'react';

const WeightHistory = ({ data, fetchTableData, listData }: any) => {
  const { deleteQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState();
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const handleDelete = async () => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery('challenge/bio-weight/delete', {
        id: recordId,
        user_id: user?.id,
        schedule_id: data?.sc?.id,
      });
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        fetchTableData();
        setDeleteConfirmationModal(!deleteConfirmationModal);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const deletePopup = (item: any) => {
    setRecordId(item);
    setDeleteConfirmationModal(!deleteConfirmationModal);
  };
  return (
    <>
      <Box>
        <CustomTable
          page={1}
          col={['Date', 'Weight', 'Action']}
          rowCount={7}
          maxHeight='360px'
          minWidth='360px'
          pagination={false}
          totalPages={0}
          totalRecords={7}
          headerBackgroundColor='var(--dashboard-plan-card)'
          padding='13px 0px 11px 18px'
        >
          {_size(listData) === 0 ? (
            <TableRow>
              <TableCell component='th' scope='row' colSpan={3} align='center'>
                {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
              </TableCell>
            </TableRow>
          ) : loading ? (
            <TableRowsLoader columnNum={3} rowsNum={5} />
          ) : (
            _map(listData, (row: any, index: any) => (
              <TableRow key={index}>
                <TableCell width='45%'>{row?.added_date}</TableCell>
                <TableCell width='30%'>
                  {row?.weight} {t('Lbs')}
                </TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      disabled={fieldDisable}
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        deletePopup(row?.id);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </Box>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={handleDelete}
        setRecordId={setRecordId}
        content={t('Are you sure you want to delete this record?')}
        title={t('Delete Confirmation')}
      />
    </>
  );
};

export default WeightHistory;
