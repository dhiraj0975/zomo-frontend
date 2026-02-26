'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import ActionButton from '@/components/Table/actionButton';
import ButtonStyled from '@/components/Button';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import PageContainer from '@/components/Container/pageContainer';
import EmptyTable from '@/components/Table/EmptyTable';
import Filter from '@/components/Filter';
import IconButtonStyled from '@/components/IconButton';
import AddLocation from './AddLocation';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import { clientManagementLocationColumns } from '@/utils/tableColumns';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import WithRole from '@/utils/withRole';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setClientManagementLocationsList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { getClientManagementLocations } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import ViewUsers from '@/images/icons/ViewUsers';
import { BackSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

function Locations() {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Department'],
    },
  });

  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();

  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);
  const {
    clientManagementLocationsList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      orgId,
    },
  } = useSelector((state: RootState) => state.firmManagement);

  const searchParams = useSearchParams();
  const isAdd: any = searchParams.get('isAdd');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const clientManagementLocationRoute = `${BROKER_ADMIN_ROUTE.CLIENT_MANAGEMENT}/${organizationId}/locations`;

  const [loading, setLoading] = useState(false);
  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [addLocationModal, setAddLocationModal] = useState(false);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'location.id',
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
      company_id: organizationId,
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const res = await getClientManagementLocations(getPaginationQuery, payload);
    if (res?.success === 1) {
      dispatch(
        setClientManagementLocationsList({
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
          orgId: organizationId,
        })
      );
    } else {
      dispatch(
        setClientManagementLocationsList({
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
        })
      );
      serverErrorToast(res);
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
    if (isAdd === '1') setAddLocationModal(true);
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
    dispatch(
      setTableFilter({
        clientManagementLocations: `?${searchParams.toString()}`,
      })
    );
  }, [searchParams]);

  const handlePageChange = (page: number, limit: any) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      clientManagementLocationRoute,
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
      `${clientManagementLocationRoute}${
        values.searchValue
          ? `?search=${encodeURIComponent(values.searchValue) || ''}`
          : ''
      }`
    );
  };

  const handleFilterReset = () => {
    if (!filters) {
      return;
    }
    setFiltersData(UNDEFINED);
    refresh(1);
    router.replace(clientManagementLocationRoute);
  };

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Manager Organization'
        pageTitle='Manage Locations'
        startIcon={
          <IconButtonStyled
            onClick={() =>
              router.push(
                `${BROKER_ADMIN_ROUTE.CLIENT_MANAGEMENT}${
                  tableFilter.clientManagement || EMPTY_STRING
                }`
              )
            }
            sx={{ mr: 1 }}
          >
            <BackSvg fillColor='var(--icon-opacity)' />
          </IconButtonStyled>
        }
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
          <ButtonStyled
            onClick={() => setAddLocationModal(!addLocationModal)}
            width='auto'
            text='Add Location'
          />
        </Stack>
        <CustomTable
          col={clientManagementLocationColumns}
          limit={paginate.limit}
          page={paginate?.page}
          handlePageChange={handlePageChange}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(clientManagementLocationColumns)}
              rowsNum={_size(list) || LIMIT}
            />
          ) : _isEmpty(list) ? (
            <EmptyTable colNum={_size(clientManagementLocationColumns)} />
          ) : (
            _map(list, (row: any, index: number) => (
              <TableRow key={index}>
                <TableCell scope='row'>{row.id}</TableCell>
                <TableCell
                  sx={{
                    wordBreak: 'break-word',
                  }}
                >
                  {row?.location_name}
                </TableCell>
                <TableCell>{row?.code}</TableCell>
                <TableCell width='200px'>
                  <Stack direction='row'>
                    <ActionButton
                      icon={<ViewUsers />}
                      title='View Users'
                      link={`${BROKER_ADMIN_ROUTE.CLIENT_MANAGEMENT}/${organizationId}/locations/${row.id}/users-location`}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      </PageContainer>
      {addLocationModal && (
        <AddLocation
          organizationId={organizationId}
          title='New Location Information'
          openModal={addLocationModal}
          toggle={() => setAddLocationModal(!addLocationModal)}
          refresh={() =>
            refresh(currentPage, filtersData, sortingData, currentLimit)
          }
        />
      )}
    </Fragment>
  );
}

export default WithRole(
  Locations,
  brokerAdminModulesAccess.programAdministration.clientManagement.locations.list
);
