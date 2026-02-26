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
import ActionButton from '@/components/Table/actionButton';
import { CustomTableCell } from '@/styles/common';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { careersColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { downloadAllTypesOfFlies } from '@common/helpers/document';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { DownloadIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  careersList,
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
      basePath: '/marketing-website/careers',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(careersColumns, (column: any, index: number) => (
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
            columnNum={_size(careersColumns)}
            rowsNum={_size(careersList) || 5}
          />
        ) : _size(careersList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(careersColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(careersList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{`${list?.first_name} ${list?.last_name}`}</TableCell>
              <TableCell>{list?.email}</TableCell>
              <TableCell>{list?.role}</TableCell>
              <TableCell>{list?.mobile || EMPTY_FIELD}</TableCell>
              <TableCell align='center'>
                {list?.resume_cv ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() => downloadAllTypesOfFlies(list?.resume_cv)}
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {list?.supporting_document ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    onClick={() =>
                      downloadAllTypesOfFlies(list?.supporting_document)
                    }
                  >
                    <ActionButton icon={<DownloadIcon />} title='Download' />
                  </Stack>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>{setDateFormat(list?.created)}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
