// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _upperCase from 'lodash/upperCase';

// Common Components
import Button from '@/components/Button';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';

// Utils
import {
  EMPTY_STRING,
  ORDER_TYPE,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { documentForQuickLinkColumns } from '@/utils/tableColumns';
import { windowOpen } from '@common/helpers/defaults';
import {
  downloadPrivateDocument,
  createPrivateDocumentLink,
} from '@common/helpers/document';

const Table = ({
  loading,
  filtersFlag,
  documentsList,
  sortingData,
  paginate,
  refresh,
  addLink,
}: any) => {
  const [page, setPage] = useState(1);
  const [order, setOrder] = useState<any>(ORDER_TYPE.ASC);
  const [orderBy, setOrderBy] = useState(EMPTY_STRING);

  useEffect(() => {
    setPage(page);
  }, [page]);

  const handleRequestSort = (property: string) => {
    const isAsc = orderBy === property && order === ORDER_TYPE.ASC;
    setOrder(isAsc ? ORDER_TYPE.DESC : ORDER_TYPE.ASC);
    setOrderBy(property);
    refresh(
      page,
      {
        order: isAsc ? _upperCase(ORDER_TYPE.DESC) : _upperCase(ORDER_TYPE.ASC),
        order_by: property,
      },
      paginate?.limit
    );
  };

  const handlePageChange = (value: number, limit: number) => {
    setPage(value);
    refresh(value, sortingData, limit || paginate?.limit);
  };

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={handlePageChange}
    >
      <TableHead>
        <TableRow>
          {_map(documentForQuickLinkColumns, (column: any, index: number) => (
            <TableCell key={index} align={column?.align} width={column?.width}>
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
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(documentForQuickLinkColumns)}
            rowsNum={_size(documentsList) || 3}
          />
        ) : _size(documentsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(documentForQuickLinkColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(documentsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.title}</TableCell>
              <TableCell>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-link)'
                  onClick={() =>
                    windowOpen(downloadPrivateDocument(15, list?.id))
                  }
                  className='cursor-pointer'
                >
                  {createPrivateDocumentLink(15, list?.id)}
                </Typography>
              </TableCell>
              <TableCell>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Add Link'
                  onClick={() =>
                    addLink({
                      ...list,
                      doc_name: createPrivateDocumentLink(15, list?.id),
                    })
                  }
                  width={116}
                />
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </TableContainer>
  );
};

export default Table;
