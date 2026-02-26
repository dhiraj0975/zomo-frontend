// Libraries
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  EMPTY_STRING,
  ORDER_TYPE,
  DATA_NOT_FOUND,
} from '@common/constants/defaults';
import { uploadHistoryImportHealthDataColumns } from '@/utils/tableColumns';
import { setPageRoute } from '@common/helpers/defaults';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  internalLinkList,
  sortingData,
  paginate,
  refresh,
}: any) => {
  const router = useRouter();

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
    refresh(currentPage, {
      order: isAsc ? _upperCase(ORDER_TYPE.DESC) : _upperCase(ORDER_TYPE.ASC),
      order_by: property,
    });
  };

  const handlePageChange = (value: number) => {
    if (currentPage !== value) {
      setPage(value);
      refresh(value, sortingData);
      let route: string = setPageRoute(
        '/internal-links',
        currentPage,
        10,
        value,
        10
      );
      router.push(route);
    }
  };

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(
            uploadHistoryImportHealthDataColumns,
            (column: any, index: number) => (
              <TableCell key={index}>
                {column.orderBy ? (
                  <TableSortLabel
                    active={orderBy === column.orderBy}
                    direction={
                      orderBy === column.orderBy ? order : ORDER_TYPE.ASC
                    }
                    onClick={() => handleRequestSort(column.orderBy)}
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
            columnNum={_size(uploadHistoryImportHealthDataColumns)}
            rowsNum={_size(internalLinkList) || 5}
          />
        ) : _size(internalLinkList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(uploadHistoryImportHealthDataColumns)}
              align='center'
            >
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(internalLinkList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.linktitle}</TableCell>
              <TableCell>{list?.linktitle}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
