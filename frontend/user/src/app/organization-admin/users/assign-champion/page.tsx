'use client';

import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { useRouter, useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { DeleteSvg, ViewSvg } from '@/images/module';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import AssignChampionForm from './components/AssignChampionForm';
import Button from '@/components/Button';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import EmptyTable from '@/components/Table/EmptyTable';
import WithRole from '@/utils/withRole';
import Filter from '@/components/Filter';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  deleteAssignChampion,
  getAssignedChampionPaginate,
} from '@/redux/actions/oragnizationActions/users';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { setChampionAssignedList } from '@/redux/slices/organizationSlices/usersSlice';
import { assignChampionCol } from '@/utils/tableColumns';
import { CheckedSvg } from '@/images/module/challenges';
import { useApiQueries } from '@/api';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { modulesAccess } from '@/utils/allowRoles';

const Assign_Champion = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const {
    championAssignedList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.users);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'wellnessAssignment.id',
  });
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    setLoading(true);
    const res = await getAssignedChampionPaginate(getPaginationQuery, {
      page,
      limit,
      org_id: user?.org_id,
      type: 'champion',
      filter_by: filters?.search_str ? 'user_name' : UNDEFINED,
      ...filters,
      ...sorting,
    });

    if (res?.success === 1) {
      dispatch(
        setChampionAssignedList({
          list: res?.data?.list,
          paginate: {
            page: res?.data?.page,
            pages: res?.data?.pages,
            limit: res?.data?.limit,
            total: res?.data?.total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
        })
      );
    } else {
      dispatch(
        setChampionAssignedList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: filters ? true : false,
          sorting: sortingData,
          refresh: false,
        })
      );
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
      filter_by: searchParams.get('search') ? 'user_name' : UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersData(filters);
      return filters;
    }
    return UNDEFINED;
  };

  useEffect(() => {
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;

    if (_size(list) !== 0 && !checkFilters && !refetch) return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      ORG_ROUTE.ASSIGN_CHAMPION,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: any) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
      filter_by: values.searchValue ? 'user_name' : UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${ORG_ROUTE.ASSIGN_CHAMPION}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(ORG_ROUTE.ASSIGN_CHAMPION);
  };

  const deleteRecord = async () => {
    setDeleteLoading(true);
    const res = await deleteAssignChampion(deleteQuery, {
      user_id: editId,
      type: 'all',
    });
    if (res?.success === 1) {
      refresh(1);
      successToast(res?.message);
      setOpenDeleteModal(false);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
  };

  return (
    <Fragment>
      <DeleteConfirmationModal
        openModal={openDeleteModal}
        content={'Are you sure that you want to delete this champion?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={deleteRecord}
      />
      {addModal && (
        <AssignChampionForm
          title={'Assign Champion'}
          open={addModal}
          refresh={() => refresh(1)}
          close={() => {
            setAddModal(false);
            setEditId(NULL);
          }}
        />
      )}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent={'space-between'}
        gap={'24px'}
      >
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <Button
          width={'auto'}
          text={'Assign Champion'}
          onClick={() => setAddModal(true)}
        />
      </Stack>
      <CustomTable
        col={assignChampionCol}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(assignChampionCol)}
            rowsNum={LIMIT}
          />
        ) : _size(list) === 0 ? (
          <EmptyTable colNum={_size(assignChampionCol)} />
        ) : (
          _map(list, (row, index) => (
            <TableRow key={row?.user_id}>
              <TableCell>{row?.user?.full_name}</TableCell>
              <TableCell align='center'>
                {row?.is_global ? (
                  <CheckedSvg
                    width='1.5rem'
                    height='1.5rem'
                    fillColor='var(--card-background-color)'
                    fillShirt='var(--icon-color)'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {row?.is_location ? (
                  <CheckedSvg
                    width='1.5rem'
                    height='1.5rem'
                    fillColor='var(--card-background-color)'
                    fillShirt='var(--icon-color)'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {row?.is_department ? (
                  <CheckedSvg
                    width='1.5rem'
                    height='1.5rem'
                    fillColor='var(--card-background-color)'
                    fillShirt='var(--icon-color)'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {row?.is_city ? (
                  <CheckedSvg
                    width='1.5rem'
                    height='1.5rem'
                    fillColor='var(--card-background-color)'
                    fillShirt='var(--icon-color)'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell align='center'>
                {row?.is_state ? (
                  <CheckedSvg
                    width='1.5rem'
                    height='1.5rem'
                    fillColor='var(--card-background-color)'
                    fillShirt='var(--icon-color)'
                  />
                ) : (
                  EMPTY_FIELD
                )}
              </TableCell>
              <TableCell>
                <Stack direction={'row'}>
                  {!row?.is_global && (
                    <ActionButton
                      icon={<ViewSvg />}
                      title='View'
                      link={`${ORG_ROUTE.ASSIGN_CHAMPION}/${row?.user_id}`}
                    />
                  )}
                  <ActionButton
                    icon={<DeleteSvg />}
                    title='Delete'
                    onClick={() => {
                      setEditId(row.user_id);
                      setOpenDeleteModal(!openDeleteModal);
                    }}
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </Fragment>
  );
};

export default WithRole(Assign_Champion, modulesAccess.users.assignChampion);
