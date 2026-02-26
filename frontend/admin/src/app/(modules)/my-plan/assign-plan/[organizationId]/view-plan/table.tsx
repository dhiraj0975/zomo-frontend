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
import { allAssignedPlansColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { AddIcon } from '@/images/table';

const Table = ({
  organizationId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  plansList,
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
      basePath: `/my-plan/assign-plan/${organizationId}/view-plan`,
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(allAssignedPlansColumns, (column: any, index: number) => (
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
            columnNum={_size(allAssignedPlansColumns)}
            rowsNum={_size(plansList) || 5}
          />
        ) : _size(plansList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(allAssignedPlansColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(plansList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.mp?.name}</TableCell>
              <TableCell>{list?.based_name}</TableCell>
              <TableCell align='center'>{list?.display_block}</TableCell>
              <TableCell align='center'>
                {list?.display_plan_to !== 1 ? (
                  <Stack
                    direction='row'
                    justifyContent='center'
                    alignItems='center'
                    spacing={1.3}
                  >
                    <ActionButton
                      path={`/my-plan/assign-plan/${organizationId}/view-plan/assign-business-rule/${list?.plan_id}`}
                      icon={<AddIcon />}
                      title='Assign Business Rule'
                    />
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
