// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _map from 'lodash/map';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { reportRequestColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { downloadDocument } from '@common/helpers/document';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { DownloadIcon, CloseIcon, CircleCheckIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  requestList,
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
      basePath: '/hra/cohort-hra/report-request',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(reportRequestColumns, (column: any, index: number) => (
            <TableCell key={index} align={column?.align} width={column?.width}>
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
            columnNum={_size(reportRequestColumns)}
            rowsNum={_size(requestList) || 5}
          />
        ) : _size(requestList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(reportRequestColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(requestList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.company?.company_name}</TableCell>
              <TableCell>{setDateFormat(list?.request_date)}</TableCell>
              <TableCell>
                {list?.file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                >
                  {list?.status === 1 ? <CircleCheckIcon /> : <CloseIcon />}
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
