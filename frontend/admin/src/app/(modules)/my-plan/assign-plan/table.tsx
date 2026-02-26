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
import { managerOrganizationColumns } from '@/utils/tableColumns';

import { useTableControls } from '@/utils/useTableControls';

// Icons
import { AddIcon, ViewIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  organizationsList,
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
      basePath: '/my-plan/assign-plan',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(managerOrganizationColumns, (column: any, index: number) => (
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
            columnNum={_size(managerOrganizationColumns)}
            rowsNum={_size(organizationsList) || 5}
          />
        ) : _size(organizationsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(managerOrganizationColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(organizationsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.company?.code || EMPTY_FIELD}</TableCell>
              <TableCell>
                {list?.company?.company_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>{list?.company?.city || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.company?.state || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.company?.country || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/my-plan/assign-plan/${list?.org_id}/add-plan`}
                    icon={<AddIcon />}
                    title='Add Plan'
                  />
                  <ActionButton
                    path={`/my-plan/assign-plan/${list?.org_id}/view-plan`}
                    icon={<ViewIcon />}
                    title='View Plan'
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
