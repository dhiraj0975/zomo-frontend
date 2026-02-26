'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ButtonStyled from '@/components/Button';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import ViewOrganization from './ViewOrganization';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import ROLE from '@common/constants/roles';
import { clientListColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  EMPTY_FIELD,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setClientList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { getBrokersPaginationList } from '@/redux/actions/brokerActions/firmManagement';

// Contexts
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

// Icons
import { ViewSVGWithCircle } from '@/images/module';

const ClientList = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Client List'],
    },
  });
  const { user, userRole } = useAuth();

  const { getPaginationQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const dispatch = useDispatch();
  const {
    clientList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.firmManagement);

  const [recordId, setRecordId] = useState<object | null | any>(NULL);

  const [openDeleteModal, setDeleteModal] = useState(false);
  const [viewOrganizationModal, setViewOrganizationModal] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'broker.id',
  });

  const refresh = async (
    page: number,
    filters?: any,
    sorting: any = sortingData,
    limit: number = LIMIT
  ) => {
    const payload = {
      page,
      limit,
      type: 'broker',
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: any = await getBrokersPaginationList(
      getPaginationQuery,
      payload
    );
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setClientList({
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
        })
      );
    } else {
      dispatch(
        setClientList({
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
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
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

  useEffect(() => {
    dispatch(setTableFilter({ clientList: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      BROKER_ADMIN_ROUTE.CLIENT_LIST,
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
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${BROKER_ADMIN_ROUTE.CLIENT_LIST}${
        values.searchValue
          ? `?search=${encodeURIComponent(values.searchValue) || EMPTY_STRING}`
          : EMPTY_STRING
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) return;
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(BROKER_ADMIN_ROUTE.CLIENT_LIST);
  };

  const columns =
    userRole === ROLE.BROKER
      ? _filter(
          clientListColumns,
          (col: any) =>
            !_includes(['View Organization', 'Broker', 'Action'], col?.title)
        )
      : clientListColumns;

  return (
    <Fragment>
      <ViewOrganization
        openModal={viewOrganizationModal}
        toggle={() => setViewOrganizationModal(!viewOrganizationModal)}
        recordId={recordId}
      />
      <PageContainer
        moduleTitle='Firm Management'
        pageTitle='Manage Organizations'
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent='space-between'
          gap='16px'
        >
          <Filter
            handleSubmit={handleFilterSubmit}
            handleReset={handleFilterReset}
            validation={false}
          />
        </Stack>
        <CustomTable
          col={columns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(columns)}
              rowsNum={_size(list) || 5}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable colNum={_size(columns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row?.company?.company_name}</TableCell>
                <TableCell>{row?.company?.state}</TableCell>
                <TableCell>{row?.region?.region_name || EMPTY_FIELD}</TableCell>
                <TableCell>
                  {row?.user?.first_name || row?.user?.last_name
                    ? `${row?.user?.first_name} ${row?.user?.last_name}`
                    : EMPTY_FIELD}
                </TableCell>
                {userRole !== ROLE.BROKER && (
                  <TableCell>
                    <ButtonStyled
                      onClick={() => {
                        setRecordId({
                          org_id: row?.org_id,
                        });
                        setViewOrganizationModal(!viewOrganizationModal);
                      }}
                      text='View Organization'
                      width='auto'
                    />
                  </TableCell>
                )}
                <TableCell>
                  <ButtonStyled
                    onClick={() =>
                      router.push(
                        `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${row?.org_id}/users`
                      )
                    }
                    text='View Users'
                    width='auto'
                  />
                </TableCell>
                {userRole !== ROLE.BROKER && (
                  <TableCell>
                    <ButtonStyled
                      onClick={() =>
                        router.push(
                          `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${row?.org_id}/brokers`
                        )
                      }
                      text='Broker'
                      width='auto'
                    />
                  </TableCell>
                )}
                {userRole !== ROLE.BROKER && (
                  <TableCell>
                    <Stack direction='row'>
                      <ActionButton
                        icon={<ViewSVGWithCircle />}
                        title='View'
                        onClick={() =>
                          router.push(
                            `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${row?.org_id}/brokers?isNotEdit=1`
                          )
                        }
                      />
                    </Stack>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  ClientList,
  brokerAdminModulesAccess.firmManagement.clientList.list
);
