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
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ModalStyled from '@/components/Modal';
import ActionButton from '@/components/Table/actionButton';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// API
import { useApiQueries } from '@/api';
import ExercideEditPopup from '@/app/(module)/(health)/trackers/exercise/editPopup';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

const TrekChallengeLogHistory = ({
  data,
  refreshList,
  mainData,
  Listloading,
}: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);
  const [recordId, setRecordId] = useState('');
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const fieldDisable = mainData?.challengeDetails?.challengeStatus !== 1;
  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: recordId,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        setLoading(false);
        refreshList();
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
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
          mainData={mainData}
        />
      </ModalStyled>
      <DeleteConfirmationModal
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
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
        minWidth='1000px'
        padding='16px 16px'
        maxHeight='400px'
        headerBackgroundColor='var(--module-card-back-color)'
        border='none'
      >
        {Listloading || loading ? (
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
              <TableCell>{item?.distance?.toLocaleString()}</TableCell>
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
    </Fragment>
  );
};

export default TrekChallengeLogHistory;
