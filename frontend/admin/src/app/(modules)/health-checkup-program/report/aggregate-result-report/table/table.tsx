// Libraries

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

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { participationReportColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reportDataList,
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
      basePath: '/health-checkup-program/report/aggregate-result-report',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(participationReportColumns, (column: any, index: number) => (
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
            columnNum={_size(participationReportColumns)}
            rowsNum={_size(reportDataList) || 5}
          />
        ) : _size(reportDataList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(participationReportColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(reportDataList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.code}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
