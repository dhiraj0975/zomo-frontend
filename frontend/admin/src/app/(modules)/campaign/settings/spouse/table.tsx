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
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { spouseSettingsColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  spouseSettingsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setSpouseSettingsListActions,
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
      basePath: '/campaign/settings/spouse',
    });

  const changeStatus = async () => {
    setChangeStatusModal(!changeStatusModal);
    if (!recordId?.id) {
      setLoading(true);
    } else {
      setSpouseSettingsListActions({
        id: recordId?.organization_id,
        newValues: recordId?.hide,
      });
    }
    try {
      const response: any = await addUpdateQuery(
        '/campaign/spouse-settings/update',
        recordId,
        'put'
      );
      if (response?.data?.success) {
        successToast(
          `Spouse setting visibility has been ${
            recordId?.hide === 0 ? 'show' : 'hide'
          } successfully.`
        );
        if (!recordId?.id) {
          refresh(currentPage, sortingData, currentLimit);
        } else {
          setRecordId(NULL);
        }
        return;
      }
      setLoading(false);
      setRecordId(NULL);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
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
          recordId?.hide === 0 ? 'show' : 'hide'
        } this spouse setting visibility?`}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(spouseSettingsColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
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
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(spouseSettingsColumns)}
              rowsNum={_size(spouseSettingsList) || 5}
            />
          ) : _size(spouseSettingsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(spouseSettingsColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(spouseSettingsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company_name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                  >
                    <Switch
                      defaultChecked={
                        list?.spousesettings?.hide === 0 ? true : false
                      }
                      onChange={() => {
                        setRecordId({
                          id: list?.spousesettings?.id,
                          organization_id: list?.id,
                          hide: list?.spousesettings?.hide === 0 ? 1 : 0,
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
