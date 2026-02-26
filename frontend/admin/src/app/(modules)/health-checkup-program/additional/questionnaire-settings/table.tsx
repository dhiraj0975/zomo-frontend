// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Switch from '@/components/Switch';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import AddFormSettingsModal from './addFormSettingsModal';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { agreementSettingColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  questionnaireSettingsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setQuestionnaireSettingsActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [addFormSettingsModal, setAddFormSettingsModal] = useState(false);
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/health-checkup-program/additional/questionnaire-settings',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setQuestionnaireSettingsActions({
      id: recordId?.id,
      fieldName: 'status',
      newValues: recordId?.status,
    });
    try {
      const response: any = await addUpdateQuery(
        '/health-checkup/questionnaire-settings/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Questionnaire setting visibility has been ${
            recordId?.status === 0 ? 'show' : 'hide'
          } successfully.`
        );
        return setRecordId(NULL);
      }
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(NULL);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      {addFormSettingsModal && (
        <AddFormSettingsModal
          openModal={addFormSettingsModal}
          toggle={() => setAddFormSettingsModal(!addFormSettingsModal)}
          recordId={recordId}
          setRecordId={setRecordId}
          refresh={() => refresh(currentPage, sortingData, currentLimit)}
        />
      )}
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.status === 0 ? 'show' : 'hide'
        } this questionnaire setting visibility?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(agreementSettingColumns, (column: any, index: number) => (
              <TableCell key={index} align={column.align}>
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={orderBy === column.orderBy ? order : 'asc'}
                    onClick={() => handleSort(column.orderBy)}
                  >
                    {column.title}
                  </TableSortLabel>
                ) : (
                  column.title
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(agreementSettingColumns)}
              rowsNum={_size(questionnaireSettingsList) || 5}
            />
          ) : _size(questionnaireSettingsList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(agreementSettingColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(questionnaireSettingsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company_name}</TableCell>
                <TableCell align='center'>
                  {list?.questionnairesettings ? (
                    <Stack
                      direction='row'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Switch
                        defaultChecked={
                          list?.questionnairesettings?.status === 0
                            ? true
                            : false
                        }
                        onChange={() => {
                          setRecordId({
                            id: list?.questionnairesettings?.id,
                            org_id: list?.id,
                            status:
                              list?.questionnairesettings?.status === 0 ? 1 : 0,
                          });
                          setChangeStatusModal(!changeStatusModal);
                        }}
                      />
                    </Stack>
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<EditIcon />}
                      title='Edit'
                      onClick={() => {
                        setRecordId({
                          id: list?.questionnairesettings?.id,
                          org_id: list?.id,
                          name: list?.company_name,
                        });
                        setAddFormSettingsModal(!addFormSettingsModal);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
