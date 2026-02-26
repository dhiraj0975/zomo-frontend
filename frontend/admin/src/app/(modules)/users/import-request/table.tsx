// Libraries

import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  EMPTY_FIELD,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { importRequestColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { downloadDocument } from '@common/helpers/document';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { DownloadIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  importRequestList,
  sortingData,
  paginate,
  setLoading,
  refresh,
}: any) => {
  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/users/import-request',
    });

  const statusMap: Record<number, string> = {
    10: 'Required Mapping',
    11: 'Request canceled',
    0: 'Import is in progress',
  };

  const getStatusLabel = (status?: number): string =>
    statusMap[status ?? -1] ?? 'Completed';

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(importRequestColumns, (column: any, index: number) => (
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
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(importRequestColumns)}
            rowsNum={_size(importRequestList) || 5}
          />
        ) : _size(importRequestList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(importRequestColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(importRequestList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.company?.name}</TableCell>
              <TableCell>{setDateFormat(list?.request_date)}</TableCell>
              <TableCell>
                {list?.census_upload_type === 0 ? 'Partial' : 'Full'}
              </TableCell>
              <TableCell align='center'>
                {list?.origional_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.origional_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.created_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.created_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.updated_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.updated_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.partial_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.partial_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.rejected_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.rejected_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.terminated_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.terminated_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.skip_file ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.skip_file)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {!list?.file_error ? (
                  <Tooltip
                    id='common-tooltip'
                    placement='top'
                    title={`id-F(${list?.flage})-R(${list?.requeststep})-T(${list?.terminate_step})-C(${list?.cuser_notify})-U(${list?.user_notify})`}
                  >
                    <Typography
                      fontSize={{ lg: 14, xl: 16 }}
                      color={
                        list?.status === 10
                          ? 'var(--color-text-error)'
                          : 'var(--color-table-body-text)'
                      }
                    >
                      {getStatusLabel(list?.status)}
                    </Typography>
                  </Tooltip>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.file_error ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadDocument(8, list?.file_error)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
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
