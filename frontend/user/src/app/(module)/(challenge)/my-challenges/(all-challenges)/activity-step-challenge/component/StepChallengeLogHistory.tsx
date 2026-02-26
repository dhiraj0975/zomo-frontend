'use client';

// Libraries
import { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import FormatTime from '@/components/FormateTime';
import IconButtonStyled from '@/components/IconButton';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ExercideEditPopup from '@/app/(module)/(health)/trackers/exercise/editPopup';
import ActionButton from '@/components/Table/actionButton';
import ModalStyled from '@/components/Modal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import Box from '@mui/material/Box';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

const StepChallengeLogHistory = ({
  mainData,
  data,
  refreshList,
  defaultDate,
  listLoading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState('');
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const fieldDisable = mainData?.challengeDetails?.challengeStatus !== 1;
  const deleteRecord = async () => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: recordId,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList(defaultDate);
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

  const editRecord = (item: any) => {
    setPopupData(item);
    setOpen(true);
  };

  const deletePopup = (item: any) => {
    setRecordId(item);
    setDeleteConfirmationModal(!deleteConfirmationModal);
  };

  return (
    <div>
      <ModalStyled
        title={popupData?.activityName}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <ExercideEditPopup
          data={popupData}
          onClose={() => setOpen(false)}
          refreshList={refreshList}
          mainData={mainData}
        />
      </ModalStyled>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        content={'Are you sure you want to delete this record?'}
        title='Delete Confirmation'
      />
      <Box
        sx={{
          borderRadius: '8px',
        }}
      >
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
          maxHeight='430px'
          minHeight='430px'
          border='none'
          minWidth='1000px'
          headerBackgroundColor='var(--dashboard-plan-card)'
        >
          {listLoading || loading ? (
            <TableRowsLoader columnNum={8} rowsNum={_size(data) || 5} />
          ) : _size(data) === 0 ? (
            <TableRow>
              <TableCell component='th' scope='row' colSpan={8} align='center'>
                {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
              </TableCell>
            </TableRow>
          ) : (
            _map(data, (item, index) => (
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
                        onClick={() => deletePopup(item?.acId)}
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
    </div>
  );
};

export default StepChallengeLogHistory;
