'use client';

// Libraries
import { useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Material-UI Components
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';

// Common Components
import CustomTable from '@/components/Table';
import FormatTime from '@/components/FormateTime';
import ActionButton from '@/components/Table/actionButton';
import ModalStyled from '@/components/Modal';
import MoveMoreEditPopup from './MoveMoreEditPopup';
import TableRowsLoader from '@/components/Table/tableRowsLoader';

// Images
import { DeleteSvg, EditSvg } from '@/images/module';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import styled from '@emotion/styled';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { convertTrackerSourceLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  margin-top: 20px;
  overflow-y: auto;
  border-radius: 12px;
  background-color: var(--module-card-back-color);
`;

const MoveMoreChallengeLogHistory = ({ data, refreshList, mainData }: any) => {
  const { deleteQuery } = useApiQueries();
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [popupData, setPopupData] = useState<any>({});
  const [selectedRow, setSelectedRow] = useState(null);
  const [deleteRowid, setDeleteRow] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const fieldDisable = mainData?.challengeDetails?.challengeStatus !== 1;

  const deleteRecord = async (id: any) => {
    setLoading(true);
    try {
      const deleteResponse = await deleteQuery(
        'tracker/activity-feeds/delete',
        {
          acId: id,
        }
      );
      if (deleteResponse?.data?.success === 1) {
        successToast(deleteResponse?.data?.message);
        refreshList();
        setDeleteOpen(false);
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

  const handleDeleteOpen = (row: any) => {
    setDeleteRow(row?.acId);
    setDeleteOpen(true);
  };

  return (
    <StyledBox>
      <DeleteConfirmationModal
        openModal={deleteOpen}
        loading={loading}
        toggle={() => {
          setDeleteOpen(false);
          setOpen(false);
        }}
        deleteRecord={() => deleteRecord(deleteRowid)}
      />
      <ModalStyled
        title={popupData.activityName}
        open={open}
        width={800}
        onClose={() => setOpen(false)}
        closeButton={true}
      >
        <MoveMoreEditPopup
          data={popupData}
          mainData={mainData}
          onClose={() => setOpen(false)}
          refreshList={refreshList}
        />
      </ModalStyled>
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
          height='100%'
          maxHeight={'400px'}
          minHeight={'400px'}
          headerBackgroundColor='var(--module-card-back-color)'
        >
          {loading ? (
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
                <TableCell>{item?.steps?.toLocaleString('en-US')}</TableCell>
                <TableCell>{item?.distance?.toLocaleString('en-US')}</TableCell>
                <TableCell>
                  <FormatTime milliseconds={item?.duration} />
                </TableCell>
                <TableCell>{item?.calories?.toLocaleString('en-US')}</TableCell>
                <TableCell>
                  {item?.logType === 'Manual' ? (
                    <Stack direction='row' spacing={1.5}>
                      <ActionButton
                        disabled={fieldDisable}
                        icon={<DeleteSvg />}
                        title='Delete'
                        onClick={() => handleDeleteOpen(item)}
                      />
                      <ActionButton
                        disabled={fieldDisable}
                        icon={<EditSvg />}
                        title='View'
                        mr='0'
                        onClick={() => editRecord(item)}
                      />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </Box>
    </StyledBox>
  );
};

export default MoveMoreChallengeLogHistory;
