'use client';

// Libraries
import React, { useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import IconButtonStyled from '@/components/IconButton';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { clientManagementLocationUserColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  POSSIBLE_TYPE,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setUsersLocationList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { getUsersLocation } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { BackSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

const ViewUsers = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Client List'],
    },
  });

  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();

  const params = useParams<{
    organizationId: string;
    locationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const locationId = params?.locationId ? parseInt(params?.locationId) : NULL;

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const viewUserRoute = `${BROKER_ADMIN_ROUTE.CLIENT_MANAGEMENT}/${organizationId}/locations/${locationId}/users-location`;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);
  const {
    usersLocationList: { list, paginate, filters, sorting, refetch, locId },
  } = useSelector((state: RootState) => state.firmManagement);

  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'user.id',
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
      call_type: 'call_type',
      location_id: locationId,
      org_id: organizationId,
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: any = await getUsersLocation(getPaginationQuery, payload);
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setUsersLocationList({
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
          locId: locationId,
        })
      );
    } else {
      dispatch(
        setUsersLocationList({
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
          locId: locationId,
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

    if (_size(list) !== 0 && !checkFilters && !refetch && locId === locationId)
      return;
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      viewUserRoute,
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
      `${viewUserRoute}${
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
    router.replace(viewUserRoute);
  };

  return (
    <PageContainer
      moduleTitle='Manage Locations'
      pageTitle='Manage Users'
      startIcon={
        <IconButtonStyled
          onClick={() =>
            router.push(
              `${
                BROKER_ADMIN_ROUTE.CLIENT_MANAGEMENT
              }/${organizationId}/locations${
                tableFilter.clientManagementLocations || EMPTY_STRING
              }`
            )
          }
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Typography
        fontWeight={500}
        color={'var(--primary-button-background-color)'}
      >
        Location :{' '}
        {!_isEmpty(list) ? list?.[0]?.location?.location_name : EMPTY_STRING}
      </Typography>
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
        col={clientManagementLocationUserColumns}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(clientManagementLocationUserColumns)}
            rowsNum={_size(list) || 5}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(clientManagementLocationUserColumns)} />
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
            </TableRow>
          ))
        )}
      </CustomTable>
    </PageContainer>
  );
};

export default WithRole(
  ViewUsers,
  brokerAdminModulesAccess.programAdministration.clientManagement.locations
    .viewUsers
);
