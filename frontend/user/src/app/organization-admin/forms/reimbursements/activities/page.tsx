'use client';

import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { Fragment, useEffect, useState } from 'react';
import Button from '@/components/Button';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import { EditSvg } from '@/images/module';
import _map from 'lodash/map';
import _size from 'lodash/size';
import AddActivityModal from './components/AddActivity';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useRouter, useSearchParams } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  AddEditActvity,
  getActivitiesData,
} from '@/redux/actions/oragnizationActions/forms';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import { setPageRoute } from '@common/helpers/defaults';
import EmptyTable from '@/components/Table/EmptyTable';
import ActivitiesFilter from '../../components/ActivitiesFilter';
import { activitiesColumns } from '@/utils/tableColumns';
import CustomizedSwitch from '@/components/Switch/Switch';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import WithRole from '@/utils/withRole';
import GlobalCell from '@/components/Table/globalCell';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const Activities = () => {
  const { addUpdateQuery, getPaginationQuery } = useApiQueries();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');
  const router = useRouter();
  const [paginate, setPaginate] = useState({
    page: currentPage,
    limit: LIMIT,
    total: 0,
    pages: 0,
  });
  const [activityModal, setActivtiyModal] = useState(false);
  const [editId, setEditId] = useState(NULL);
  const [loading, setLoading] = useState(false);
  const [activitiesList, setActivitiesList] = useState<any>(EMPTY_ARRAY);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [record, setRecord] = useState<any>(null);
  const [updateLoading, setUpdateLoading] = useState(false);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handlePageChange = (page: any, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.REIMBURSEMENTS_ACTIVITIES,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    refreshData(page, { searchStr, searchBy }, limit);
  };

  useEffect(() => {
    refreshData(currentPage, { searchStr, searchBy }, currentLimit);
  }, [currentPage, currentLimit, searchStr, searchBy]);

  const refreshData = async (
    page: any,
    filter: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      enable_reimbursement: 1,
      visibility: user.org_id,
      page,
      limit: limit,
      filter_by: filter.searchBy || '',
      search_str: filter.searchStr || '',
      order: 'ASC',
      order_by: 'id',
    };
    setLoading(true);
    const res = await getActivitiesData(getPaginationQuery, payload);
    if (res?.success === 1) {
      setActivitiesList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.REIMBURSEMENTS_ACTIVITIES}${`?search_by=${
        values.searchBy ? values.searchBy?.['id'] : ''
      }&search=${encodeURIComponent(values.searchValue)}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.REIMBURSEMENTS_ACTIVITIES);
  };

  const handleActivtiyHideShow = async (activity: any) => {
    setUpdateLoading(true);
    const payload = {
      id: activity.id,
      activity_display: activity.activity_display === 1 ? 0 : 1,
    };
    const res = await AddEditActvity(addUpdateQuery, payload, activity.id);
    if (res?.success === 1) {
      successToast(res?.message);
      setRecord(NULL);
      setOpenUpdateStatusModal(false);
      refreshData(currentPage, { searchStr, searchBy }, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  return (
    <Fragment>
      <ConfirmationModal
        openModal={updateStatusModal}
        title='Change Status Confirmation'
        loading={updateLoading}
        toggle={() => {
          setRecord(NULL);
          setOpenUpdateStatusModal(false);
        }}
        description='Are you sure that you want to change status?'
        action={() => handleActivtiyHideShow(record)}
      />
      {activityModal && (
        <AddActivityModal
          title={editId ? 'Edit Activity' : 'Add Activity'}
          open={activityModal}
          editId={editId}
          refreshData={refreshData}
          close={() => {
            setActivtiyModal(false);
            setEditId(NULL);
          }}
        />
      )}

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent={'space-between'}
        gap={'16px'}
      >
        <ActivitiesFilter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <Button
          onClick={() => {
            setActivtiyModal(!activityModal);
          }}
          width={isMobile ? '100%' : 'auto'}
          minwidth={'fit-content'}
          text='Add Activity'
        />
      </Stack>

      {/* table */}
      <CustomTable
        col={activitiesColumns}
        handlePageChange={handlePageChange}
        limit={paginate.limit}
        page={paginate?.page}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(activitiesColumns)}
            rowsNum={LIMIT}
          />
        ) : _size(activitiesList) === 0 ? (
          <EmptyTable colNum={_size(activitiesColumns)} />
        ) : (
          _map(activitiesList, (row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>
                {' '}
                <GlobalCell
                  text={row.activity_name}
                  condition={row.accebility !== 'Organization Specific'}
                />
              </TableCell>
              <TableCell>{row.category?.category_name}</TableCell>
              <TableCell>
                {row.accebility === 'Organization Specific' &&
                (user.role_id !== ROLE.CHAMPION ||
                  row.created_by === user.id) ? (
                  <CustomizedSwitch
                    defaultChecked={row.activity_display === 1 ? false : true}
                    onChange={() => {
                      setOpenUpdateStatusModal(true);
                      setRecord(row);
                    }}
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>

              <TableCell align='center'>
                {row.accebility === 'Organization Specific' &&
                (user.role_id !== ROLE.CHAMPION ||
                  row.created_by === user.id) ? (
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit'
                    onClick={() => {
                      setEditId(row.id);
                      setActivtiyModal(true);
                    }}
                    mr='0'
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

export default WithRole(Activities, modulesAccess.forms);
