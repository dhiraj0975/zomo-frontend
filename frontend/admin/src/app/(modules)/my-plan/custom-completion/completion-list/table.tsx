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

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { completionsListColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { ViewIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  completionsList,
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
      basePath: '/my-plan/custom-completion/completion-list',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(completionsListColumns, (column: any, index: number) => (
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
            columnNum={_size(completionsListColumns)}
            rowsNum={_size(completionsList) || 5}
          />
        ) : _size(completionsList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(completionsListColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(completionsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.users?.code || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.users?.username || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.users?.full_name || EMPTY_FIELD}</TableCell>
              <TableCell>
                {list?.company?.company_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/my-plan/custom-completion/completion-list/view/${list?.company?.id}/${list?.user_id}`}
                    icon={<ViewIcon />}
                    title='View'
                  />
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
