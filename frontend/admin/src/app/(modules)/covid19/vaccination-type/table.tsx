// Libraries
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { vaccinationTypeColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  vaccinationTypesList,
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
      basePath: '/covid19/vaccination-type',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(vaccinationTypeColumns, (column: any, index: number) => (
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
            columnNum={_size(vaccinationTypeColumns)}
            rowsNum={_size(vaccinationTypesList) || 5}
          />
        ) : _size(vaccinationTypesList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(vaccinationTypeColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(vaccinationTypesList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-button-background-alt)'
                  className='cursor-pointer user-select'
                  onClick={() =>
                    router.push(
                      `/covid19/vaccination-type/${list?.org_id}/view`
                    )
                  }
                >
                  {list?.org_id === 0
                    ? 'All Company'
                    : list?.company?.company_name}
                </Typography>
              </TableCell>
              <TableCell align='center'>{list?.type_count}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
