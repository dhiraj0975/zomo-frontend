// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { ageGenderPreventiveCareReportColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { CloseIcon, CircleCheckIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  ageGenderPreventiveCareReportList,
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
      basePath:
        '/health-checkup-program/report/age-gender-preventive-care-report',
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
            ageGenderPreventiveCareReportColumns,
            (column: any, index: number) => (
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
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(ageGenderPreventiveCareReportColumns)}
            rowsNum={_size(ageGenderPreventiveCareReportList) || 5}
          />
        ) : _size(ageGenderPreventiveCareReportList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(ageGenderPreventiveCareReportColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(ageGenderPreventiveCareReportList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.fullName}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                >
                  {list?.status === 1 ? <CircleCheckIcon /> : <CloseIcon />}
                </Stack>
              </TableCell>
              <TableCell>{list?.submissionDate}</TableCell>
              <TableCell>{list?.screeningCompleted}</TableCell>
              <TableCell>{list?.screeningCompletedValue}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
