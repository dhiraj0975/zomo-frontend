// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import { CustomTableCell } from '@/styles/common';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { globalCoachDashboardClientInformationColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loadInformation,
  activeTab,
  loading,
  currentPage,
  currentLimit,
  quickLinkFoldersList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/global-coach-dashboard',
      activeTab,
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(
            globalCoachDashboardClientInformationColumns,
            (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
                columnMinWidth={column?.minWidth}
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
              </CustomTableCell>
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {!loadInformation && loading ? (
          <TableRowsSkeleton
            columnNum={_size(globalCoachDashboardClientInformationColumns)}
            rowsNum={_size(quickLinkFoldersList) || 5}
          />
        ) : _size(quickLinkFoldersList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(globalCoachDashboardClientInformationColumns)}
              align='center'
            >
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(quickLinkFoldersList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.full_name || EMPTY_FIELD}</TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.user_count ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.event_complete ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.total_assign ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.health_score ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.biometric_score ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.high_risk_coach ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.task_complete ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.status ?? EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {loadInformation ? (
                  <Stack className='flex-justify-align'>
                    <CircularProgress size={16} color='inherit' />
                  </Stack>
                ) : (
                  list?.total_note ?? EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
