// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';

// Common Components
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import ROLE from '@common/constants/roles';
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { globalCoachUsersColumns } from '@/utils/tableColumns';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import {
  CommentsIcon,
  IncentiveSummaryIcon,
  EHAAssessmentIcon,
  EHAResultsIcon,
  EventAttendanceIcon,
  AddBiometricIcon,
  MyPlanIcon,
} from '@/images/table';

const Table = ({
  organizationId,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  usersList,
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
      basePath: `/administration/organizations/${organizationId}/users`,
    });

  return (
    <Box>
      <TableContainer
        page={page}
        paginate={paginate}
        handlePageChange={handlePageChange}
      >
        <TableHead>
          <TableRow>
            {_map(globalCoachUsersColumns, (column: any, index: number) => (
              <TableCell
                key={index}
                align={column?.align}
                width={column?.width}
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
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {loading ? (
            <TableRowsSkeleton
              columnNum={_size(globalCoachUsersColumns)}
              rowsNum={_size(usersList) || 5}
            />
          ) : _size(usersList) === 0 ? (
            <TableRow>
              <TableCell
                colSpan={_size(globalCoachUsersColumns)}
                align='center'
              >
                {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
              </TableCell>
            </TableRow>
          ) : (
            _map(usersList, (list: any, index: any) => (
              <TableRow key={index}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{list?.full_name}</TableCell>
                <TableCell>{list?.code}</TableCell>
                <TableCell>{list?.company?.name}</TableCell>
                <TableCell>{list?.email}</TableCell>
                <TableCell>{list?.username}</TableCell>
                <TableCell>
                  <Stack direction='row' alignItems='center' spacing={1.3}>
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/comments`}
                      icon={<CommentsIcon />}
                      title='Comments'
                    />
                    {_includes(
                      [ROLE.REGISTERED, ROLE.SPOUSE],
                      list?.role?.id
                    ) && (
                      <ActionButton
                        path={`/administration/organizations/${organizationId}/users/${list?.id}/incentive-summary`}
                        icon={<IncentiveSummaryIcon />}
                        title='Incentive Summary'
                      />
                    )}
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/eha-assessment`}
                      icon={<EHAAssessmentIcon />}
                      title='EHA Assessment'
                    />
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/eha-results`}
                      icon={<EHAResultsIcon />}
                      title='EHA Results'
                    />
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/biometric`}
                      icon={<AddBiometricIcon />}
                      title='Biometric'
                    />
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/event-attendance`}
                      icon={<EventAttendanceIcon />}
                      title='Event Attendance'
                    />
                    <ActionButton
                      path={`/administration/organizations/${organizationId}/users/${list?.id}/my-plan`}
                      icon={<MyPlanIcon />}
                      title='My Plan'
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
