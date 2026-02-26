// Libraries
import { useRouter } from 'next/navigation';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';
import { CustomTableCell } from '@/styles/common';

// Utils
import { DATA_NOT_FOUND, EMPTY_FIELD } from '@common/constants/defaults';
import { globalDataManagerReviewColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';
import { downloadDocument } from '@common/helpers/document';

// Icons
import { ViewIcon, EditIcon } from '@/images/table';

const Table = ({
  loading,
  currentPage,
  currentLimit,
  reviewList,
  sortingData,
  paginate,
  selectedAll,
  selected,
  handleClearAllClick,
  handleSelectAllClick,
  handleSelectSingleClick,
  refresh,
}: any) => {
  const router = useRouter();

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/global-data-manager-dashboard',
    });

  return (
    <TableContainer
      page={page}
      paginate={paginate}
      handlePageChange={(value: number, limit: number) => {
        if (value === currentPage && limit === currentLimit) return;
        handlePageChange(value, limit);
        handleClearAllClick();
      }}
    >
      <TableHead>
        <TableRow>
          {_map(
            globalDataManagerReviewColumns,
            (column: any, index: number) => (
              <CustomTableCell
                key={index}
                align={column?.align}
                width={column?.width}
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
                ) : column.title === 'checkbox' ? (
                  <SingleButton
                    checked={selectedAll}
                    onClick={() => handleSelectAllClick(selectedAll)}
                  />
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
            columnNum={_size(globalDataManagerReviewColumns)}
            rowsNum={_size(reviewList) || 5}
          />
        ) : _size(reviewList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(globalDataManagerReviewColumns)}
              align='center'
            >
              {DATA_NOT_FOUND}
            </TableCell>
          </TableRow>
        ) : (
          _map(reviewList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>
                <SingleButton
                  checked={_includes(selected, list?.id)}
                  onClick={() => handleSelectSingleClick(list?.id)}
                />
              </TableCell>
              <TableCell>{list?.id}</TableCell>
              <TableCell>{list?.company?.company_name}</TableCell>
              <TableCell>{list?.createForm?.title}</TableCell>
              <TableCell>{list?.user?.full_name}</TableCell>
              <TableCell>{list?.activity?.activity_name}</TableCell>
              <TableCell>{list?.activity_date}</TableCell>
              <TableCell>{list?.added_date}</TableCell>
              <TableCell>
                {list?.attachments ? (
                  <Typography
                    fontSize={{ lg: 14, xl: 16 }}
                    color='var(--color-link)'
                    onClick={() => downloadDocument(2, list?.attachments)}
                    className='cursor-pointer'
                  >
                    {list?.attachments}
                  </Typography>
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                {(
                  { 1: 'Approved', 2: 'Not Approved' } as Record<number, string>
                )[Number(list?.status)] || 'Pending Review'}
              </TableCell>
              <TableCell align='center'>{EMPTY_FIELD}</TableCell>
              <TableCell>
                <Typography
                  fontSize={{ lg: 14, xl: 16 }}
                  color='var(--color-text-error)'
                  className='cursor-pointer'
                  onClick={() =>
                    router.push(
                      `/global-data-manager-dashboard/${list?.id}/view-form`
                    )
                  }
                >
                  Pending
                </Typography>
              </TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/global-data-manager-dashboard/${list?.id}/edit-form`}
                    icon={<EditIcon />}
                    title='Edit'
                  />
                  <ActionButton
                    path={`/global-data-manager-dashboard/${list?.id}/view-form`}
                    icon={<ViewIcon />}
                    title='View'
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
