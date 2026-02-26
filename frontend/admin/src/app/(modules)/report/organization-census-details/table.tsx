// Libraries

import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import moment from 'moment';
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
} from '@common/constants/defaults';
import { organizationCensusDetailsColumns } from '@/utils/tableColumns';
import { downloadPrivateDocument } from '@common/helpers/document';
import { useTableControls } from '@/utils/useTableControls';
import { windowOpen, getRowNumber } from '@common/helpers/defaults';

// Icons
import { DownloadIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  organizationCensusDetailsList,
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
      basePath: '/report/organization-census-details',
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
            organizationCensusDetailsColumns,
            (column: any, index: number) => (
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
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(organizationCensusDetailsColumns)}
            rowsNum={_size(organizationCensusDetailsList) || 5}
          />
        ) : _size(organizationCensusDetailsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(organizationCensusDetailsColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(organizationCensusDetailsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{getRowNumber(index, page, currentLimit)}</TableCell>
              <TableCell>
                {moment(list?.created_copy).format('MM-DD-YYYY hh:mm A')}
              </TableCell>
              <TableCell>
                {list?.status === 2 ? '	Completed' : 'In Progress'}
              </TableCell>
              <TableCell>
                {list?.fileExists ? (
                  <ActionButton
                    icon={<DownloadIcon />}
                    title='Download'
                    onClick={() =>
                      windowOpen(
                        downloadPrivateDocument(18, list?.id, list?.file)
                      )
                    }
                  />
                ) : (
                  'File not exist'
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
