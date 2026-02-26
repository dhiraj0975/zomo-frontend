// Libraries
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import SelectBox from '@/components/SelectBox';
import TableContainer from '@/components/Table';
import TableRowsSkeleton from '@/components/Skeleton/tableRowsSkeleton';
import ActionButton from '@/components/Table/actionButton';

// Utils
import {
  DATA_NOT_FOUND,
  START_SEARCHING_TO_SEE_RESULTS,
} from '@common/constants/defaults';
import { globalCoachOrganizationsColumns } from '@/utils/tableColumns';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useTableControls } from '@/utils/useTableControls';

// Icons
import { UsersIcon, PlanLabelIcon, ViewIcon } from '@/images/table';

// API
import { useApiQueries } from '@/api';

const myPlanOrderList = [
  { id: 0, name: 'End Date' },
  { id: 1, name: 'Percentage Completion' },
];

const Table = ({
  isCoach,
  loading,
  filtersFlag,
  currentPage,
  currentLimit,
  organizationsList,
  sortingData,
  paginate,
  refresh,
  setOrganizationsListActions,
}: any) => {
  const { addUpdateQuery } = useApiQueries();

  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const { page, order, orderBy, handleSort, handlePageChange } =
    useTableControls({
      currentPage,
      currentLimit,
      sortingData,
      totalCount: paginate?.total,
      refresh,
      basePath: '/administration/organizations',
    });

  const changePlanOrder = async (
    id: number,
    settingId: number,
    order: number
  ) => {
    setOrganizationsListActions({
      id: id,
      fieldName: 'plan_order',
      newValues: order,
    });
    try {
      const response: any = await addUpdateQuery(
        '/company/settings/update',
        {
          id: settingId,
          plan_order: order,
        },
        'put'
      );
      if (response?.data?.success) {
        return successToast('Plan order has been updated successfully.');
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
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
            globalCoachOrganizationsColumns,
            (column: any, index: number) => (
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
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {loading ? (
          <TableRowsSkeleton
            columnNum={_size(globalCoachOrganizationsColumns)}
            rowsNum={_size(organizationsList) || 5}
          />
        ) : _size(organizationsList) === 0 ? (
          <TableRow>
            <TableCell
              colSpan={_size(globalCoachOrganizationsColumns)}
              align='center'
            >
              {filtersFlag ? DATA_NOT_FOUND : START_SEARCHING_TO_SEE_RESULTS}
            </TableCell>
          </TableRow>
        ) : (
          _map(organizationsList, (list: any, index: any) => (
            <TableRow key={index}>
              <TableCell>{list?.code}</TableCell>
              <TableCell>{list?.company_name}</TableCell>
              <TableCell>{list?.city}</TableCell>
              <TableCell>{list?.state}</TableCell>
              <TableCell>{list?.country}</TableCell>
              <TableCell>
                <SelectBox
                  list={myPlanOrderList}
                  value={_find(myPlanOrderList, {
                    id: list?.company_setting?.plan_order,
                  })}
                  optionKey='name'
                  onChange={(value: any) =>
                    changePlanOrder(
                      list?.id,
                      list?.company_setting?.id,
                      value?.id
                    )
                  }
                  width={190}
                  backgroundColor='var(--color-transparent)'
                  disableClearable
                />
              </TableCell>
              <TableCell>
                <Stack direction='row' alignItems='center' spacing={1.3}>
                  <ActionButton
                    path={`/administration/organizations/${list?.id}/users`}
                    icon={<UsersIcon />}
                    title='Users'
                  />
                  <ActionButton
                    path={`/administration/organizations/${list?.id}/plan-label`}
                    icon={<PlanLabelIcon />}
                    title='Plan Label'
                  />
                  {isCoach && (
                    <ActionButton
                      path={`/coach/assignments/${list?.id}/assign-coach?viewOnly=1`}
                      icon={<ViewIcon />}
                      title='Assign Coach'
                    />
                  )}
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
