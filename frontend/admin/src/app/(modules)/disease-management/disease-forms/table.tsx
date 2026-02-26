// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _noop from 'lodash/noop';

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
import { diseaseFormsColumns } from '@/utils/tableColumns';

import { useTableControls } from '@/utils/useTableControls';

// Icons
import { EditIcon, ViewIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  diseaseFormsList,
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
      basePath: '/disease-management/disease-forms',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(diseaseFormsColumns, (column: any, index: number) => (
            <TableCell key={index} width={column?.width}>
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
            columnNum={_size(diseaseFormsColumns)}
            rowsNum={_size(diseaseFormsList) || 5}
          />
        ) : _size(diseaseFormsList) === 0 ? (
          <TableRow>
            <TableCell colSpan={_size(diseaseFormsColumns)} align='center'>
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(diseaseFormsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.title}</TableCell>
              <TableCell>{list?.disease?.title || EMPTY_FIELD}</TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/disease-management/disease-forms/add/${list?.id}`}
                    icon={<EditIcon />}
                    title='Edit'
                  />
                  <ActionButton
                    icon={<ViewIcon />}
                    title='View Disease Form'
                    onClick={_noop}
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
