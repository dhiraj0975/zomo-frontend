// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { incentiveReportColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// API
import { useApiQueries } from '@/api';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  incentiveReportsList,
  sortingData,
  paginate,
  setLoading,
  refresh,
  setIncentiveReportsListActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/campaign/incentive-report',
    });

  const changeStatus = async (id: any) => {
    setIncentiveReportsListActions({
      id,
      fieldName: 'status',
      newValues: 0,
    });
    try {
      const response: any = await addUpdateQuery(
        '/incentive/incentivereports/update',
        { id, status: 0 },
        'put'
      );
      if (response?.data?.success) {
        return successToast(
          'Incentive report status has been updated successfully.'
        );
      }
      serverErrorToast(response);
    } catch (error) {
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
          {_map(incentiveReportColumns, (column: any, index: number) => (
            <TableCell key={index} width={column?.width}>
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
            columnNum={_size(incentiveReportColumns)}
            rowsNum={_size(incentiveReportsList) || 5}
          />
        ) : _size(incentiveReportsList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(incentiveReportColumns)} align='center'>
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(incentiveReportsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.company?.company_name}</TableCell>
              <TableCell>{setDateFormat(list?.request_date)}</TableCell>
              <TableCell>{list?.report_type}</TableCell>
              <TableCell>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-button-background-alt)'
                  className='cursor-pointer user-select'
                  whiteSpace='nowrap'
                  onClick={() => changeStatus(list?.id)}
                >
                  {list?.status === 1 ? 'Change In Progress' : EMPTY_FIELD}
                </Typography>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
