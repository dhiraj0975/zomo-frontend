// Libraries
import { useState, useEffect } from 'react';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _upperCase from 'lodash/upperCase';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import UserDetailsModal from '../../userDetailsModal';
import ParticipationSummaryModal from '../../participationSummaryModal';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
  ORDER_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { participationReportColumns } from '@/utils/tableColumns';

// Icons
import { ViewIcon, UserIcon } from '@/images/table';

const Table = ({
  organizationId,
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

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [userDetailsModal, setUserDetailsModal] = useState(false);
  const [participationSummaryModal, setParticipationSummaryModal] =
    useState(false);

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
    <Box>
      <UserDetailsModal
        openModal={userDetailsModal}
        toggle={() => setUserDetailsModal(!userDetailsModal)}
        recordId={recordId}
        setRecordId={setRecordId}
      />
      <ParticipationSummaryModal
        openModal={participationSummaryModal}
        toggle={() => setParticipationSummaryModal(!participationSummaryModal)}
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
            {_map(participationReportColumns, (column: any, index: number) => (
              <TableCell key={index}>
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
              columnNum={_size(participationReportColumns)}
              rowsNum={_size(reportDataList) || 5}
            />
          ) : _size(reportDataList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(participationReportColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(reportDataList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{list?.username}</TableCell>
                <TableCell>{list?.fullName}</TableCell>
                <TableCell>{list?.created}</TableCell>
                <TableCell>{list?.userComplateAllReqStatus}</TableCell>
                <TableCell>{list?.physicianFormCompletionStatus}</TableCell>
                <TableCell>{list?.physicianFormCompletionDate}</TableCell>
                <TableCell>{list?.dentalFormCompletionStatus}</TableCell>
                <TableCell>{list?.dentalFormCompletionDate}</TableCell>
                <TableCell>{list?.optometristFormCompletionStatus}</TableCell>
                <TableCell>{list?.optometristFormCompletionDate}</TableCell>
                <TableCell>
                  {list?.tobaccoAfidavitFormCompletionStatus}
                </TableCell>
                <TableCell>{list?.tobaccoAfidavitFormCompletionDate}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      icon={<UserIcon />}
                      title='User Details'
                      onClick={() => {
                        setRecordId({
                          id: list?.userId,
                        });
                        setUserDetailsModal(true);
                      }}
                    />
                    <ActionButton
                      icon={<ViewIcon />}
                      title='Participation Summary'
                      onClick={() => {
                        setRecordId({
                          id: list?.userId,
                          orgId: organizationId,
                        });
                        setParticipationSummaryModal(true);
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
