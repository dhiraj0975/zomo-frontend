'use client';

import PageContainer from '@/components/Container/pageContainer';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Fragment, useEffect, useState } from 'react';
import Filter from '@/components/Filter';
import Button from '@/components/Button';
import { ORG_ROUTE } from '@/utils/routeConstant';
import {
  EMPTY_ARRAY,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import _size from 'lodash/size';
import _find from 'lodash/find';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setPageRoute } from '@common/helpers/defaults';
import {
  createHealthyHabitActivity,
  deleteHealthyHabitActivity,
  healthyHabitActivityActions,
  healthyHabitActivityPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import CustomizedSwitch from '@/components/Switch/Switch';
import { DeleteSvg, EditSvg } from '@/images/module';
import ActionButton from '@/components/Table/actionButton';
import _map from 'lodash/map';
import CreateActivities from './components/CreateActivities';
import { challengeCheckList } from '@common/mocks/challenges';
import { useTranslation } from '@/contexts/LangContext';
import CheckBoxButton from '@/components/CheckBox/CheckBoxButton';
import { manageActivitiesColumns } from '@/utils/tableColumns';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ManageActivities = () => {
  const { addUpdateQuery, deleteQuery, getListQuery, getPaginationQuery } =
    useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;
  const router = useRouter();
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [paginateData, setPaginateData] = useState<any>([]);
  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setUpdateStatusModal] = useState(false);
  const [statusId, setStatusId] = useState(NULL);
  const [status, setStatus] = useState<any>(NULL);
  const [checkAll, setCheckAll] = useState(false);
  const [checkedIds, setCheckedIds] = useState<any>([]);
  const [activateDeactivateModal, setActivateDeactivateModal] = useState(false);
  const [actionType, setActionType] = useState<string>();

  const handleCheckBoxChange = (selectedRowId: any) => {
    clearSelectors();
    setCheckedIds(
      checkedIds.includes(selectedRowId)
        ? checkedIds.filter((id: any) => id !== selectedRowId)
        : [...checkedIds, selectedRowId]
    );
  };

  // table
  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      editId
        ? `${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}/${editId}`
        : `${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  const refreshData = async (
    page: any,
    searchStr: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
      search_str: searchStr || '',
      order_by: 'ha.created',
    };
    setPaginateLoading(true);
    const res = await healthyHabitActivityPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setPaginateData(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setPaginateData(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: deleteRecord?.['id'],
      schedule_id: scheduleId,
    };
    const res = await deleteHealthyHabitActivity(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: statusId,
      schedule_id: scheduleId,
      org_id: user.org_id,
      status,
    };

    const res = await createHealthyHabitActivity(
      addUpdateQuery,
      payload,
      statusId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleActions = async () => {
    setUpdateLoading(true);

    if (_size(checkedIds) === 0) {
      handleClose();
    } else {
      const payload = {
        id: checkedIds.join(','),
        action: actionType,
      };

      const res = await healthyHabitActivityActions(getListQuery, payload);
      if (res?.success === 1) {
        successToast(res?.message);
        handleClose();
        refreshData(currentPage, searchStr, currentLimit);
      } else {
        serverErrorToast(res);
      }
    }

    setUpdateLoading(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setUpdateStatusModal(false);
    setDeleteRecord(NULL);
    setStatusId(NULL);
    setStatus(NULL);
    setActivateDeactivateModal(false);
    setActionType('');
    setCheckedIds([]);
    clearSelectors();
  };

  const handleFilterSubmit = (values: any) => {
    if (editId) {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_ACTIVITIES
        }/${scheduleId}/${editId}${`?search=${encodeURIComponent(
          values.searchValue
        )}`}`
      );
    } else {
      router.replace(
        `${
          ORG_ROUTE.MANAGE_ACTIVITIES
        }/${scheduleId}${`?search=${encodeURIComponent(values.searchValue)}`}`
      );
    }
  };

  const handleFilterReset = () => {
    if (editId) {
      router.replace(`${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}/${editId}`);
    } else {
      router.replace(`${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}`);
    }
  };

  const setRowCheckAll = (value: boolean) => {
    if (value) {
      const checkAllData = _map(paginateData, (row) => row.id);
      setCheckedIds(checkAllData);
    } else {
      setCheckedIds(EMPTY_ARRAY);
    }
  };

  useEffect(() => {
    setRowCheckAll(checkAll);
  }, [checkAll]);

  const clearSelectors = () => {
    setCheckAll(false);
    setCheckedIds(EMPTY_ARRAY);
  };

  return (
    <Fragment>
      <CreateActivities refreshData={refreshData} />

      <PageContainer moduleTitle='' pageTitle='' plugin='Challenge'>
        {openDeleteModal && (
          <DeleteConfirmationModal
            openModal={openDeleteModal}
            content={'Are you sure that you want to delete this activity?'}
            loading={deleteLoading}
            toggle={handleClose}
            deleteRecord={handleDelete}
          />
        )}
        {updateStatusModal && (
          <ConfirmationModal
            openModal={updateStatusModal}
            title='Change Status Confirmation'
            loading={updateLoading}
            toggle={handleClose}
            description='Are you sure that you want to change status?'
            action={handleStatusUpdate}
          />
        )}
        {activateDeactivateModal && (
          <ConfirmationModal
            openModal={activateDeactivateModal}
            title='Change Status Confirmation'
            loading={updateLoading}
            toggle={handleClose}
            description={
              _size(checkedIds) > 0
                ? `Are you sure that you want to ${actionType} selected activities?`
                : `Please select at least one activities`
            }
            action={handleActions}
          />
        )}

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent={'space-between'}
          gap={'16px'}
        >
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          <Stack direction={'row'} gap={'16px'}>
            <Button
              onClick={() => {
                setActionType('activate');
                setActivateDeactivateModal(true);
              }}
              width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'auto'}
              borderColor='transparent'
              textColor='#FFF'
              backgroundColor='#1DC894'
              text='Activate Selected'
            />
            <Button
              onClick={() => {
                setActionType('deactivate');
                setActivateDeactivateModal(true);
              }}
              width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'auto'}
              borderColor='transparent'
              textColor='#FFF'
              backgroundColor='#FF9800'
              text='Deactivate Selected'
            />
            <Button
              onClick={() => {
                setActionType('delete');
                setActivateDeactivateModal(true);
              }}
              width={useMediaQuery(SCREEN_SOLUTION.MOBILE) ? '100%' : 'auto'}
              borderColor='transparent'
              textColor='#FFF'
              backgroundColor='#F1416C'
              text='Delete Selected'
            />
          </Stack>
        </Stack>

        <CustomTable
          col={manageActivitiesColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
          checkComponent={
            <CheckBoxButton
              checked={checkAll}
              onClick={() => setCheckAll(!checkAll)}
            />
          }
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(manageActivitiesColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(paginateData) === 0 ? (
            <EmptyTable colNum={_size(manageActivitiesColumns)} />
          ) : (
            _map(paginateData, (row, index) => (
              <TableRow key={row.id}>
                <TableCell>
                  <CheckBoxButton
                    checked={checkedIds?.includes(row.id)}
                    onClick={() => {
                      handleCheckBoxChange(row.id);
                    }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    width: '40%',
                  }}
                >
                  {row.name}
                </TableCell>
                <TableCell>{row.avalue}</TableCell>
                <TableCell>{row.amax}</TableCell>
                <TableCell
                  sx={{
                    textTransform: 'capitalize',
                  }}
                >
                  {t(
                    _find(challengeCheckList.activity_type, {
                      id: row.atype,
                    })?.name || ''
                  )}
                </TableCell>
                <TableCell>
                  {t(
                    _find(challengeCheckList.frequency, {
                      value: row.frequency,
                    })?.name || 'Daily'
                  )}
                </TableCell>
                <TableCell>{row.is_track === 1 ? t('Yes') : t('No')}</TableCell>
                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={row?.status === 1 ? true : false}
                    onChange={() => {
                      setStatusId(row.id);
                      setStatus(row.status === 1 ? 0 : 1);
                      setUpdateStatusModal(!updateStatusModal);
                    }}
                  />
                </TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setDeleteRecord(row);
                      }}
                    />
                    <ActionButton
                      icon={<EditSvg />}
                      title='Edit'
                      link={`${ORG_ROUTE.MANAGE_ACTIVITIES}/${scheduleId}/${row.id}`}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ManageActivities, modulesAccess.challenges);
