// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import ReadMoreText from '@/components/ReadMoreText/table';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import { CustomTableCell } from '@/styles/common';

// Utils
import { EMPTY_FIELD, DATA_NOT_FOUND } from '@common/constants/defaults';
import { inquiriesColumns } from '@/utils/tableColumns';

import { setDateFormat } from '@common/helpers/date';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  inquiriesList,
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
      basePath: '/marketing-website/inquiries',
    });

  return (
    <Box>
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(inquiriesColumns, (column: any, index: number) => (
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
              columnNum={_size(inquiriesColumns)}
              rowsNum={_size(inquiriesList) || 5}
            />
          ) : _size(inquiriesList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(inquiriesColumns)} align='center'>
                {DATA_NOT_FOUND}
              </TableCell>
            </TableRow>
          ) : (
            _map(inquiriesList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.name || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.email || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.company || EMPTY_FIELD}</TableCell>
                <TableCell>{list?.mobile || EMPTY_FIELD}</TableCell>
                <TableCell>
                  {list?.message ? (
                    <ReadMoreText title='Message' content={list?.message} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>{list?.subscribe || EMPTY_FIELD}</TableCell>
                <TableCell>{setDateFormat(list?.created)}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
