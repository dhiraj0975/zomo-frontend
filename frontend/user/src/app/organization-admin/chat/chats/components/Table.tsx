import Filter from '@/components/Filter';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import Box from '@mui/material/Box';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Button from '@/components/Button';
import { Fragment } from 'react';
import { chatColumns } from '@/utils/tableColumns';
import { useRouter } from 'next/navigation';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { EMPTY_FIELD, LIMIT } from '@common/constants/defaults';
import useLangTranslation from '@/contexts/useLangTranslation';

interface ChatTableProps {
  loading: boolean;
  handlePageChange: any;
  paginate: any;
  paginateData: any;
  handleFilterSubmit: any;
  handleFilterReset: any;
  navigateRoute?: string;
}

const ChatTable = ({
  loading,
  handlePageChange,
  paginate,
  paginateData,
  handleFilterSubmit,
  handleFilterReset,
  navigateRoute,
}: ChatTableProps) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Chat'],
    },
  });
  const router = useRouter();

  return (
    <Fragment>
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
      />
      <CustomTable
        col={chatColumns}
        handlePageChange={handlePageChange}
        limit={paginate?.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader columnNum={_size(chatColumns)} rowsNum={LIMIT} />
        ) : _size(paginateData) === 0 ? (
          <EmptyTable colNum={_size(chatColumns)} />
        ) : (
          _map(paginateData, (row, index) => (
            <TableRow key={row.id}>
              <TableCell>{row.title || EMPTY_FIELD}</TableCell>
              <TableCell align='center'>
                <Box
                  component={'span'}
                  sx={{
                    width: 'fit-content',
                    borderRadius: '20px',
                    border: '1px solid var(--primary-button-background-color)',
                    backgroundColor: 'var(--primary-button-back-opacity)',
                    color: 'var(--primary-button-background-color)',
                    padding: '8px 20px',
                  }}
                >
                  {row?.total}
                </Box>
              </TableCell>
              <TableCell>
                {row.id ? (
                  <Button
                    onClick={() => {
                      row?.url
                        ? router.push(row?.url)
                        : navigateRoute &&
                          router.push(`${navigateRoute}/${row.id}`);
                    }}
                    minwidth={'fit-content'}
                    text={row.button.text}
                    startIcon={row.button.icon}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default ChatTable;
