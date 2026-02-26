// Libraries
import { useState } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import AddDueDateTextModal from './addDueDateTextModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import { dueDateTextsColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { AddIcon, EditIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  dueDateTextsList,
  sortingData,
  paginate,
  refresh,
  changeDueDateText,
}: any) => {
  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [addDueDateTextModal, setAddDueDateTextModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/campaign/due-date-text',
    });

  return (
    <Box>
      {addDueDateTextModal && (
        <AddDueDateTextModal
          openModal={addDueDateTextModal}
          toggle={() => setAddDueDateTextModal(!addDueDateTextModal)}
          recordId={recordId}
          setRecordId={setRecordId}
          changeDueDateText={changeDueDateText}
        />
      )}
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(dueDateTextsColumns, (column: any, index: number) => (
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
              columnNum={_size(dueDateTextsColumns)}
              rowsNum={_size(dueDateTextsList) || 5}
            />
          ) : _size(dueDateTextsList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(dueDateTextsColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(dueDateTextsList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company?.code}</TableCell>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>{list?.due_date_text || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={list?.due_date_text ? <EditIcon /> : <AddIcon />}
                      title={list?.due_date_text ? 'Edit' : 'Add'}
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                          dueDateText: list?.due_date_text,
                        });
                        setAddDueDateTextModal(!addDueDateTextModal);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </TableContainer>
    </Box>
  );
};

export default Table;
