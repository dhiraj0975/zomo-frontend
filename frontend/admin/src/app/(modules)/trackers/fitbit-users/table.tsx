// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import Button from '@/components/Button';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { passDateFormatInRequest } from '@common/helpers/date';
import { fitbitUsersColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  usersList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [fetchPointLoading, setFetchPointLoading] = useState<any>(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/trackers/fitbit-users',
    });

  const getDailySteps = async (data: any) => {
    setFetchPointLoading(data?.user_id);
    try {
      const response: any = await getOneQuery(
        '/tracker/authorized-users/daily-steps',
        {
          date: passDateFormatInRequest(new Date()),
          user_id: data?.user_id,
        }
      );
      if (response?.data?.success) {
        setFetchPointLoading(false);
        return successToast(response?.data?.message);
      }
      setFetchPointLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setFetchPointLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(fitbitUsersColumns, (column: any, index: number) => (
            <TableCell key={index}>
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
            columnNum={_size(fitbitUsersColumns)}
            rowsNum={_size(usersList) || 5}
          />
        ) : _size(usersList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(fitbitUsersColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(usersList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.user?.id}</TableCell>
              <TableCell>{list?.user?.first_name}</TableCell>
              <TableCell>{list?.user?.last_name}</TableCell>
              <TableCell>{list?.user?.email}</TableCell>
              <TableCell>{list?.company?.name}</TableCell>
              <TableCell>{list?.username}</TableCell>
              <TableCell>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Fetch Point'
                  width={118}
                  onClick={() => getDailySteps(list)}
                  loading={fetchPointLoading === list?.user_id}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
