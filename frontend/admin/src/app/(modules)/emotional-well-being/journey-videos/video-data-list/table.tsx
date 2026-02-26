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
import ViewAndInviteModal from './viewAndInviteModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  NULL,
} from '@common/constants/defaults';
import { videosColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { InviteIcon } from '@/images/table';

const Table = ({
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  videosList,
  sortingData,
  paginate,
  refresh,
  tagAssignList,
  setTagAssignList,
  setTagAssignListActions,
}: any) => {
  const [recordId, setRecordId] = useState<object | null>(NULL);
  const [viewAndInviteModal, setViewAndInviteModal] = useState(false);

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/emotional-well-being/journey-videos/video-data-list',
    });

  return (
    <Box>
      <ViewAndInviteModal
        tagAssignList={tagAssignList}
        setTagAssignList={setTagAssignList}
        setTagAssignListActions={setTagAssignListActions}
        openModal={viewAndInviteModal}
        toggle={() => setViewAndInviteModal(!viewAndInviteModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(videosColumns, (column: any, index: number) => (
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
              columnNum={_size(videosColumns)}
              rowsNum={_size(videosList) || 5}
            />
          ) : _size(videosList) === 0 ? (
            <TableRow>
              <TableCell colSpan={_size(videosColumns)} align='center'>
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(videosList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.company?.company_name}</TableCell>
                <TableCell>{list?.title}</TableCell>
                <TableCell>{list?.created}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<InviteIcon />}
                      title='Assign Tag & Assign Tag List'
                      onClick={() => {
                        setRecordId({
                          id: list?.id,
                        });
                        setViewAndInviteModal(!viewAndInviteModal);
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
