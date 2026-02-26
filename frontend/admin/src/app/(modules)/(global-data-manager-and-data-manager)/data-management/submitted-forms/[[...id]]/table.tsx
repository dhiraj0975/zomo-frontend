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
import { DATA_NOT_FOUND } from '@common/constants/defaults';
import { dataManagerSubmittedFormColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  formsList,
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
      basePath: '/data-management/submitted-forms',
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
            dataManagerSubmittedFormColumns,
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
            columnNum={_size(dataManagerSubmittedFormColumns)}
            rowsNum={_size(formsList) || 5}
          />
        ) : _size(formsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(dataManagerSubmittedFormColumns)}
              align='center'
            >
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(formsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.full_name}</TableCell>
              <TableCell>{list?.date_obtain}</TableCell>
              <TableCell>{list?.form_type}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
