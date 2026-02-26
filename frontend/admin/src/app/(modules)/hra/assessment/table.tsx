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
import { assessmentsColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { AddAssessmentIcon, AddBiometricIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  usersList,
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
      basePath: '/hra/assessment',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(assessmentsColumns, (column: any, index: number) => (
            <CustomTableCell key={index} columnMinWidth={column?.minWidth}>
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
            columnNum={_size(assessmentsColumns)}
            rowsNum={_size(usersList) || 5}
          />
        ) : _size(usersList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(assessmentsColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(usersList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.username}</TableCell>
              <TableCell>{list?.first_name || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.last_name || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.company?.company_name}</TableCell>
              <TableCell>{list?.status === 1 ? 'Yes' : 'No'}</TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/hra/assessment/user-assessment/${list?.company?.id}/${list?.id}`}
                    icon={<AddAssessmentIcon />}
                    title='Add Assessment'
                  />
                  <ActionButton
                    path={`/hra/assessment/add-biometric/${list?.id}`}
                    icon={<AddBiometricIcon />}
                    title='Add Biometric'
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
