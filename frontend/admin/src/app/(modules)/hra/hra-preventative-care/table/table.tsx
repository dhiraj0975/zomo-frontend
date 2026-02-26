// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _upperCase from 'lodash/upperCase';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  ORDER_TYPE,
  EMPTY_STRING,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import { commonDetailReportColumns } from '@/utils/tableColumns';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  reportDataList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const [page, setPage] = useState(currentPage);
  const [order, setOrder] = useState<any>(ORDER_TYPE.ASC);
  const [orderBy, setOrderBy] = useState(EMPTY_STRING);

  useEffect(() => {
    setPage(currentPage);
  }, [currentPage]);

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === ORDER_TYPE.ASC;
    setOrder(isAsc ? ORDER_TYPE.DESC : ORDER_TYPE.ASC);
    setOrderBy(property);
    refresh(
      currentPage,
      {
        order: isAsc ? _upperCase(ORDER_TYPE.DESC) : _upperCase(ORDER_TYPE.ASC),
        order_by: property,
      },
      currentLimit
    );
  };

  const handlePageChange = (value: number, limit: number) => {
    if (value === currentPage && limit === currentLimit) return;
    const pagesSize = Math.ceil(paginate?.total / limit);
    const newPage = currentPage > pagesSize ? 1 : value;
    setPage(newPage);
    refresh(newPage, sortingData, limit);
  };

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(commonDetailReportColumns, (column: any, index: number) => (
            <TableCell key={index} width={column?.width}>
              {column.orderBy ? (
                <TableSortLabel
                  active={orderBy === column.orderBy}
                  direction={orderBy === column.orderBy ? order : 'asc'}
                  onClick={() => handleRequestSort(column.orderBy)}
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
            columnNum={_size(commonDetailReportColumns)}
            rowsNum={_size(reportDataList) || 5}
          />
        ) : _size(reportDataList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(commonDetailReportColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(reportDataList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>
                {`${list?.user?.first_name} ${list?.user?.last_name}`}
              </TableCell>
              <TableCell>{list?.user?.company?.company_name}</TableCell>
              <TableCell>
                {list?.user?.department?.dept_name || EMPTY_FIELD}
              </TableCell>
              <TableCell>
                {list?.user?.location?.location_name || EMPTY_FIELD}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
