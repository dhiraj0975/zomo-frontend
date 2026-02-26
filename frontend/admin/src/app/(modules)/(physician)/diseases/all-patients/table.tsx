// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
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
import { diseasesAllPatientsColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  diseasesList,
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
      basePath: '/diseases/all-patients',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(diseasesAllPatientsColumns, (column: any, index: number) => (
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
            columnNum={_size(diseasesAllPatientsColumns)}
            rowsNum={_size(diseasesList) || 5}
          />
        ) : _size(diseasesList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(diseasesAllPatientsColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(diseasesList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.user?.full_name}</TableCell>
              <TableCell>{list?.disease?.title}</TableCell>
              <TableCell>{list?.form?.code}</TableCell>
              <TableCell>{setDateFormat(list?.date_completed)}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
