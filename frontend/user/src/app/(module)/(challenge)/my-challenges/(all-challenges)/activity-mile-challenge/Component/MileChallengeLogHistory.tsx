'use client';

// Libraries
import { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import CustomTable from '@/components/Table';
import FormatTime from '@/components/FormateTime';
import ModalStyled from '@/components/Modal';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import useAuth from '@/contexts/useAuth';
import ExercideEditPopup from '@/app/(module)/(health)/trackers/exercise/editPopup';
import ActionButton from '@/components/Table/actionButton';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

const MileChallengeLogHistory = ({ data, refreshList, listData }: any) => {
  const { deleteQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const handleDelete = async () => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: recordId,
          user_id: user?.id,
          schedule_id: data?.sc?.id,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList();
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
    <Fragment>
      <ModalStyled
        title={popupData.activityName}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <ExercideEditPopup
          data={popupData}
          onClose={() => setOpen(false)}
          refreshList={refreshList}
          mainData={data}
        />
      </ModalStyled>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={handleDelete}
        setRecordId={setRecordId}
        content={t('Are you sure you want to delete this record?')}
        title='Delete Confirmation'
      />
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
        maxHeight='400px'
        minHeight='400px'
        border='none'
        minWidth='1000px'
        headerBackgroundColor='var(--dashboard-plan-card)'
      >
        {loading ? (
          <TableRowsLoader columnNum={8} rowsNum={_size(listData) || 5} />
        ) : _size(listData) === 0 ? (
          <TableRow>
            <TableCell component='th' scope='row' colSpan={8} align='center'>
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </TableCell>
          </TableRow>
        ) : (
          _map(listData, (item, index) => (
            <TableRow key={index}>
              <TableCell>{item?.collectionDate}</TableCell>
              <TableCell>{t(item?.activityName)}</TableCell>
              <TableCell>
                {t(convertTrackerSourceLabel(item?.appName))}
              </TableCell>
              <TableCell>{item?.steps?.toLocaleString('en-US')}</TableCell>
              <TableCell>{item?.distance?.toLocaleString('en-US')}</TableCell>
              <TableCell>
                <FormatTime milliseconds={item?.duration} />
              </TableCell>
              <TableCell>{item?.calories?.toLocaleString('en-US')}</TableCell>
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
    </Fragment>
  );
};

export default MileChallengeLogHistory;
