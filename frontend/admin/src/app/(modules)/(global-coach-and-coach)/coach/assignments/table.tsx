// Libraries
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { coachAssignmentsColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { ViewIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  coachAssignmentsList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const router = useRouter();

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/coach/assignments',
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
            {_map(coachAssignmentsColumns, (column: any, index: number) => (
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
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(coachAssignmentsColumns)}
              rowsNum={_size(coachAssignmentsList) || 5}
            />
          ) : _size(coachAssignmentsList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(coachAssignmentsColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(coachAssignmentsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.company_name}</TableCell>
                <TableCell>{list?.city}</TableCell>
                <TableCell>{list?.state}</TableCell>
                <TableCell>{list?.country}</TableCell>
                <TableCell>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Coach'
                    onClick={() =>
                      router.push(`/coach/assignments/${list?.id}/assign-coach`)
                    }
                    width={85}
                  />
                </TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/coach/assignments/${list?.id}/assign-coach?viewOnly=1`}
                      icon={<ViewIcon />}
                      title='Assign Coach'
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
