'use client';

// Libraries
import React, { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import ActionButton from '@/components/Table/actionButton';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import IconButtonStyled from '@/components/IconButton';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { brokerUserColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  POSSIBLE_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setBrokerUsersList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { getBrokerUsers } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { ViewSvg, BackSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

const Users = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Client List'],
    },
  });
  const { user } = useAuth();

  const { getPaginationQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();

  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const brokerUserRoute = `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${organizationId}/users`;

  const dispatch = useDispatch();
  const {
    brokerUsersList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      orgId,
      companyName,
    },
  } = useSelector((state: RootState) => state.firmManagement);

  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'created',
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
      org_id: organizationId,
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: any = await getBrokerUsers(getPaginationQuery, payload);
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total, company },
      } = response;
      dispatch(
        setBrokerUsersList({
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
        setBrokerUsersList({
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

  useEffect(() => {
    dispatch(setTableFilter({ brokerUsers: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      brokerUserRoute,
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
      `${brokerUserRoute}${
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
    router.replace(brokerUserRoute);
  };

  return (
    <PageContainer
      moduleTitle='Manage Organizations'
      pageTitle={`Users of ${companyName}`}
      startIcon={
        <IconButtonStyled
          onClick={() => router.push(BROKER_ADMIN_ROUTE.CLIENT_LIST)}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Filter
        handleSubmit={handleFilterSubmit}
        handleReset={handleFilterReset}
        validation={false}
      />
      <CustomTable
        col={brokerUserColumns}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(brokerUserColumns)}
            rowsNum={_size(list) || 5}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(brokerUserColumns)} />
        ) : (
          _map(list, (row: any, index: number) => (
            <TableRow key={index}>
              <TableCell scope='row'>{row?.full_name}</TableCell>
              <TableCell>{row?.code}</TableCell>
              <TableCell>{row?.role?.title}</TableCell>
              <TableCell>{row?.username}</TableCell>
              <TableCell>
                {row?.status === 1 ? POSSIBLE_TYPE.YES : POSSIBLE_TYPE.NO}
              </TableCell>
              <TableCell>
                <Stack direction='row'>
                  <ActionButton
                    icon={<ViewSvg />}
                    title='View'
                    onClick={() =>
                      router.replace(`${brokerUserRoute}/edit-user/${row?.id}`)
                    }
                  />
                </Stack>
              </TableCell>
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(
  Users,
  brokerAdminModulesAccess.firmManagement.clientList.users.list
);
