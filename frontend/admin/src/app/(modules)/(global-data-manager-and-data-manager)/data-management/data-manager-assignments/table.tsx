// Libraries
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { globalDataManagerOrganizationsColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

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
  const router = useRouter();

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/data-management/data-manager-assignments',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(
            globalDataManagerOrganizationsColumns,
            (column: any, index: number) => (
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
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(globalDataManagerOrganizationsColumns)}
            rowsNum={_size(organizationsList) || 5}
          />
        ) : _size(organizationsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(globalDataManagerOrganizationsColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(organizationsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.company?.code}</TableCell>
              <TableCell>{list?.company?.name}</TableCell>
              <TableCell>{list?.company?.city}</TableCell>
              <TableCell>{list?.company?.state}</TableCell>
              <TableCell>{list?.company?.country}</TableCell>
              <TableCell>
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                >
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Users'
                    backgroundColor='var(--color-button-background-alt)'
                    borderColor='var(--color-button-background-alt)'
                    onClick={() =>
                      router.push(
                        `/data-management/data-manager-assignments/${list?.org_id}/users`
                      )
                    }
                    width={85}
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
