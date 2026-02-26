'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _includes from 'lodash/includes';
import _isEqual from 'lodash/isEqual';

// Common Components
import Filters from './filters';
import Table from './table';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { organizationTable } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';
import {
  setOrganizationsList,
  setOrganizationsListActions,
} from '@/redux/slices/organizationsSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const Organizations = () => {
  const { userRole }: any = useAuth();
  const { getPaginationQuery } = useApiQueries();

  useBreadcrumb('Organizations', organizationTable);
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();

  const hideGlobalButtons = _includes(
    [ROLE.CLIENT_ENGAGEMENT_MANAGER],
    userRole
  );

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    organizationsList: { list, paginate, filters, sorting, refetch },
  } = useSelector((state: RootState) => state.organizationsReducer);

  const [loading, setLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'company.status',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setLoading(true);
    const paginateData = {
      is_testing: 0,
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
    };
    try {
      const response: any = await getPaginationQuery(
        '/organization/paginate',
        paginateData
      );
      setLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setOrganizationsList({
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
      }
      dispatch(
        setOrganizationsList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: false,
          sorting: sortingData,
          refetch: false,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      filter_by: searchParams.get('searchBy') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
      is_testing: searchParams.get('status') || UNDEFINED,
    };
    const isEmpty = checkIsFilterEmpty(filters);
    if (!isEmpty) {
      setFiltersFlag(true);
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
    dispatch(setTableFilter({ organizations: `?${searchParams.toString()}` }));
  }, [searchParams]);

  const setFilters = (data: any) => {
    if (_isEqual(data, filtersData)) return;
    refresh(1, data || UNDEFINED);
    setFiltersFlag(data ? true : false);
    setFiltersData(data || UNDEFINED);
  };

  const resetFilters = () => {
    if (filtersFlag) {
      refresh(1);
      setFiltersFlag(false);
      setFiltersData(UNDEFINED);
    }
  };

  return (
    <Box>
      <Meta title='Organizations' description='' />
      <Filters
        hideGlobalButtons={hideGlobalButtons}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        userRole={userRole}
        loading={loading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        organizationsList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setLoading}
        setDataPackage={(id: number, status: number) =>
          dispatch(
            setOrganizationsListActions({
              actionName: 'data_package',
              id,
              fieldName: 'membership_plan_id',
              newValues: status,
            })
          )
        }
        setDiseaseManagement={(id: number, status: number) =>
          dispatch(
            setOrganizationsListActions({
              actionName: 'disease',
              id,
              fieldName: 'diseasemanagement',
              newValues: status,
            })
          )
        }
        setNewAutomaticReportPassword={(id: number, newPassword: string) =>
          dispatch(
            setOrganizationsListActions({
              actionName: 'automatic_report_password',
              id,
              fieldName: 'zip_report_password',
              newValues: newPassword,
            })
          )
        }
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
        setOrganizationsListActions={(actionsDetails: any) =>
          dispatch(setOrganizationsListActions(actionsDetails))
        }
      />
    </Box>
  );
};

export default withRole(Organizations, modulesAccess?.organizations?.list);
