'use client';

// Libraries
import { Fragment, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _size from 'lodash/size';
import _map from 'lodash/map';

// Common Components
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import ActionButton from '@/components/Table/actionButton';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import AssignBrokerForm from './components/AssignBrokerForm';
import Filter from '@/components/Filter';
import IconButtonStyled from '@/components/IconButton';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { assignBrokersListColumns } from '@/utils/tableColumns';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  deleteAssignBrokers,
  getBrokersPaginationList,
} from '@/redux/actions/brokerActions/firmManagement';
import { setAssignBrokersList } from '@/redux/slices/brokerSlices/firmManagementSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteSvg, ViewSvg, BackSvg } from '@/images/module';
import { CheckedSvg } from '@/images/module/challenges';
import useAuth from '@/contexts/useAuth';

const AssignBrokers = () => {
  const { deleteQuery, getPaginationQuery } = useApiQueries();
  const { user } = useAuth();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const isNotEdit: any = searchParams.get('isNotEdit');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const brokersRoute = `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${organizationId}/brokers`;

  const dispatch = useDispatch();
  const {
    assignBrokersList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      orgId,
      companyName,
    },
  } = useSelector((state: RootState) => state.firmManagement);

  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'broker.id',
  });

  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [editId, setEditId] = useState<any>(null);
  const [addModal, setAddModal] = useState(false);

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    setLoading(true);
    const payload = {
      page,
      limit,
      org_id: organizationId,
      type: 'assignPaginate',
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    const response = await getBrokersPaginationList(
      getPaginationQuery,
      payload
    );

    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total, company },
      } = response;
      dispatch(
        setAssignBrokersList({
          list,
          paginate: {
            page,
            pages,
            limit,
            total,
          },
          filters: filters ? true : false,
          sorting: sorting,
          refetch: false,
          orgId: organizationId,
          companyName: company?.company_name,
        })
      );
    } else {
      dispatch(
        setAssignBrokersList({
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
          orgId: organizationId,
          companyName: EMPTY_STRING,
        })
      );
      serverErrorToast(response);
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

    if (
      _size(list) !== 0 &&
      !checkFilters &&
      !refetch &&
      orgId === organizationId
    )
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      brokersRoute,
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
      `${brokersRoute}${`?search=${encodeURIComponent(values.searchValue)}`}`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(brokersRoute);
  };

  const deleteRecord = async () => {
    setDeleteLoading(true);
    const res = await deleteAssignBrokers(deleteQuery, {
      user_id: editId,
      type: 'all',
      assign_org: user.assign_org,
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
        content={'Are you sure that you want to delete this broker?'}
        loading={deleteLoading}
        toggle={() => setOpenDeleteModal(!openDeleteModal)}
        deleteRecord={deleteRecord}
      />
      {addModal && (
        <AssignBrokerForm
          organizationId={organizationId}
          title='Assign Broker'
          open={addModal}
          refresh={() => refresh(1)}
          close={() => {
            setAddModal(false);
            setEditId(NULL);
          }}
        />
      )}
      <PageContainer
        moduleTitle='Firm Management'
        pageTitle={`Assigned Broker of ${companyName}`}
        startIcon={
          <IconButtonStyled
            onClick={() => router.push(BROKER_ADMIN_ROUTE.CLIENT_LIST)}
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
      >
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent={'space-between'}
          gap={'24px'}
        >
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
          />
          {isNotEdit !== '1' && (
            <Button
              width='auto'
              text='Assign Champion'
              onClick={() => setAddModal(true)}
            />
          )}
        </Stack>
        <CustomTable
          col={assignBrokersListColumns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(assignBrokersListColumns)}
              rowsNum={_size(assignBrokersListColumns) || LIMIT}
            />
          ) : _size(list) === 0 ? (
            <EmptyTable colNum={_size(assignBrokersListColumns)} />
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
                        link={`${brokersRoute}/${row?.user_id}`}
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
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  AssignBrokers,
  brokerAdminModulesAccess.firmManagement.clientList.brokers.list
);
