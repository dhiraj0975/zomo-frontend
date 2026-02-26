'use client';

// Libraries
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { fileListColumns } from '@/utils/tableColumns';
import { useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { checkIsFilterEmpty, setPageRoute } from '@common/helpers/defaults';
import WithRole from '@/utils/withRole';
import {
  EMPTY_ARRAY,
  EMPTY_STRING,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { ApiPaginateResponse, Paginate, Sorting } from '@common/types/defaults';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import { setDataManagementsList } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { getDataManagementsList } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

// Icons
import { ViewSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

interface CompanyType {
  id: number;
  company_type: string;
}

interface Company {
  id: number;
  code: string;
  company_name: string;
  state: string;
  city: string;
  country: string;
  company_type: CompanyType;
}

interface ListItem {
  id: number;
  org_id: number;
  user_id: number;
  broker_admin_id: number;
  location: number;
  department: number;
  state: string;
  city: string;
  is_global: number;
  region_id: number | null;
  status: number;
  company: Company;
}

interface OrganizationData extends Paginate {
  list: ListItem[];
  company: Company | null;
}

interface CompanyListResponse extends ApiPaginateResponse {
  data: OrganizationData;
}

const ManageOrganizations = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'File List'],
    },
  });

  const { getPaginationQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { user } = useAuth();

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const dispatch = useDispatch();
  const {
    dataManagementsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.firmManagement);

  const [filtersData, setFiltersData] = useState<any>(UNDEFINED);
  const [loading, setLoading] = useState<boolean>(false);
  const [sortingData] = useState<Sorting>({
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
      type: 'mainPage',
      ...filters,
      ...sorting,
      assign_org: user.assign_org,
    };
    setLoading(true);
    const response: CompanyListResponse = await getDataManagementsList(
      getPaginationQuery,
      payload
    );
    if (response?.success === 1) {
      const {
        data: { list, page, pages, limit, total },
      } = response;
      dispatch(
        setDataManagementsList({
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
        setDataManagementsList({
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
    dispatch(
      setTableFilter({ clientManagement: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  const handlePageChange = (page: number, limit: number) => {
    refresh(page, filtersData, sortingData, limit);
    let route: any = setPageRoute(
      BROKER_ADMIN_ROUTE.FILE_LIST,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
  };

  const handleFilterSubmit = (values: { searchValue: string }) => {
    const data = {
      search_str: values.searchValue || UNDEFINED,
    };
    setFiltersData(data);
    refresh(1, data);
    router.replace(
      `${BROKER_ADMIN_ROUTE.FILE_LIST}${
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
    router.replace(BROKER_ADMIN_ROUTE.FILE_LIST);
  };

  return (
    <PageContainer moduleTitle='Program Administration' pageTitle='File List'>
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
        col={fileListColumns}
        limit={paginate.limit}
        page={paginate?.page}
        handlePageChange={handlePageChange}
        totalRecords={paginate?.total}
        totalPages={paginate?.pages}
        pagination={true}
      >
        {loading ? (
          <TableRowsLoader
            columnNum={_size(fileListColumns)}
            rowsNum={_size(list) || 5}
          />
        ) : _isEmpty(list) ? (
          <EmptyTable colNum={_size(fileListColumns)} />
        ) : (
          _map(list, (row: ListItem, index: number) => (
            <TableRow key={index}>
              <TableCell scope='row'>{row?.company?.company_name}</TableCell>
              <TableCell>
                <Stack direction='row'>
                  <ActionButton
                    icon={<ViewSvg />}
                    title='View Files'
                    link={`${BROKER_ADMIN_ROUTE.FILE_LIST}/${row?.company?.id}/view-files`}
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
  ManageOrganizations,
  brokerAdminModulesAccess.programAdministration.documents.fileList.list
);
