'use client';

// Libraries
import React, { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import CustomTable from '@/components/Table';
import FormatTime from '@/components/FormateTime';
import ActionButton from '@/components/Table/actionButton';

import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import ModalStyled from '@/components/Modal';
import ExercideEditPopup from '@/app/(module)/(health)/trackers/exercise/editPopup';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

const HealthyHabitHistory = ({
  data,
  logList,
  loading,
  defaultDate,
  refreshList,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState('');
  const [deleloading, setDeleLoading] = useState<string | null>(null);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const deleteRecord = async () => {
    setDeleLoading(recordId);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: recordId,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast('Record Deleted Successfully');
        refreshList();
        setDeleteConfirmationModal(!deleteConfirmationModal);
        setDeleLoading(null);
      }
    } catch (error) {
      serverErrorToast(error);
      setDeleLoading(null);
    } finally {
      setDeleLoading(null);
    }
  };
  const editRecord = (item: any) => {
    setPopupData(item);
    setOpen(true);
  };

  const deletePopup = (item: any) => {
    setRecordId(item?.acId);
    setDeleteConfirmationModal(!deleteConfirmationModal);
  };
  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        content={t('Are you sure you want to delete this record?')}
      />
      <ModalStyled
        title={popupData?.activityName}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <ExercideEditPopup
          isDisplayAllActivity={true}
          mainData={data}
          data={popupData}
          onClose={() => setOpen(false)}
          refreshList={() => refreshList(defaultDate)}
        />
      </ModalStyled>
      <Box>
        <CustomTable
          col={[
            'Date',
            'Activity',
            'Source',
            'Steps',
            'Miles',
            'Duration',
            'Calories',
            'Action',
          ]}
          rowCount={5}
          pagination={false}
          padding='16px 16px'
          minHeight='400px'
          maxHeight='400px'
          minWidth='800px'
          headerBackgroundColor='var(--dashboard-plan-card)'
        >
          {loading ? (
            <TableRowsLoader columnNum={8} rowsNum={_size(logList) || 5} />
          ) : _size(logList) === 0 ? (
            <TableRow>
              <TableCell component='th' scope='row' colSpan={8} align='center'>
                {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
              </TableCell>
            </TableRow>
          ) : (
            _map(logList, (item, index) => (
              <TableRow key={index}>
                <TableCell>{item?.collectionDate}</TableCell>
                <TableCell>{t(item?.activityName)}</TableCell>
                <TableCell>
                  {t(convertTrackerSourceLabel(item?.appName))}
                </TableCell>
                <TableCell>{item?.steps?.toLocaleString()}</TableCell>
                <TableCell>{item?.distance}</TableCell>
                <TableCell>
                  <FormatTime milliseconds={item?.duration} />
                </TableCell>
                <TableCell>{item?.calories?.toLocaleString()}</TableCell>
                <TableCell>
                  {item?.logType === 'Manual' ? (
                    <Fragment>
                      <ActionButton
                        disabled={fieldDisable}
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => deletePopup(item)}
                      />
                      <ActionButton
                        disabled={fieldDisable}
                        icon={<EditSvg />}
                        title='Edit'
                        onClick={() => editRecord(item)}
                      />
                    </Fragment>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </Box>
    </Fragment>
  );
};

export default HealthyHabitHistory;
