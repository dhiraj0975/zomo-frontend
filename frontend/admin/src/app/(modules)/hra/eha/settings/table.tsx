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
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { emotionalWellBeingSurveySettingsColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  settingsList,
  sortingData,
  paginate,
  refresh,
  setLoading,
  setSettingsListActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [changeStatusModal, setChangeStatusModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/hra/eha/settings',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    setSettingsListActions({
      id: recordId?.org_id,
      fieldName: 'is_emo_health_asssessments',
      newValues: recordId?.is_emo_health_asssessments,
    });
    try {
      const response: any = await addUpdateQuery(
        '/company/settings/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Emotional well-being survey setting has been ${
            recordId?.is_emo_health_asssessments === 1 ? 'enable' : 'disable'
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
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={changeStatus}
        setRecordId={setRecordId}
        customTitle={`Are you sure that you want to  ${
          recordId?.is_emo_health_asssessments === 1 ? 'enable' : 'disable'
        } this emotional well-being survey setting?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(
              emotionalWellBeingSurveySettingsColumns,
              (column: any, index: number) => (
                <TableCell
                  key={index}
                  align={column.align}
                  width={column?.width}
                >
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
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(emotionalWellBeingSurveySettingsColumns)}
              rowsNum={_size(settingsList) || 5}
            />
          ) : _size(settingsList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(emotionalWellBeingSurveySettingsColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(settingsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company_name}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        list?.company_settings?.is_emo_health_asssessments === 1
                          ? true
                          : false
                      }
                      onChange={() => {
                        setRecordId({
                          org_id: list?.id,
                          is_emo_health_asssessments:
                            list?.company_settings
                              ?.is_emo_health_asssessments === 1
                              ? 0
                              : 1,
                        });
                        setChangeStatusModal(!changeStatusModal);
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
