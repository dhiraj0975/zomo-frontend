// Libraries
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
import { CustomTableCell } from '@/styles/common';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { viewUserBiometricColumns } from '@/utils/tableColumns';
import { setDateFormat } from '@common/helpers/date';
import { useTableControls } from '@/utils/useTableControls';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  userBiometricsList,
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
      basePath: '/biometrics/all-patients/540963/view-user-biometric',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(viewUserBiometricColumns, (column: any, index: number) => (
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
            columnNum={_size(viewUserBiometricColumns)}
            rowsNum={_size(userBiometricsList) || 5}
          />
        ) : _size(userBiometricsList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(viewUserBiometricColumns)} align='center'>
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(userBiometricsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.height || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.weight || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-title)'
                >
                  <Typography
                    variant='caption'
                    fontSize={{ lg: 14, xl: 16 }}
                    marginRight={0.375}
                  >
                    Systolic :
                  </Typography>
                  {list?.systolic || EMPTY_FIELD}
                </Typography>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-title)'
                >
                  <Typography
                    variant='caption'
                    fontSize={{ lg: 14, xl: 16 }}
                    marginRight={0.375}
                  >
                    Diastolic :
                  </Typography>
                  {list?.diastolic || EMPTY_FIELD}
                </Typography>
              </TableCell>
              <TableCell>{list?.hdl || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.ldl || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.total_cholesterol || EMPTY_FIELD}</TableCell>
              <TableCell>{list?.triglycerides || EMPTY_FIELD}</TableCell>
              <TableCell>{setDateFormat(list?.created)}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
