'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import moment from 'moment';
import _filter from 'lodash/filter';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { globalDataManagerAssessmentsReviewTable } from '@/utils/breadcrumbList';
import {
  EMPTY_ARRAY,
  DATE_FORMATE,
  EMPTY_FIELD,
  UNDEFINED,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';
import { useSelectionHandlers } from '@/utils/useTableRowSelectionHandlers';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setBreadcrumb, setTableFilter } from '@/redux/slices/commonSlice';
import { setOrgSpecificUserList } from '@/redux/slices/DataManager/usersSlice';

// API
import { useApiQueries } from '@/api';

const Users = () => {
  const params = useParams<{ organizationId: string }>();

  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  const { getPaginationQuery } = useApiQueries();

  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const dispatch = useDispatch();
  const {
    orgSpecificUserList: {
      list,
      paginate,
      filters,
      sorting,
      refetch,
      orgId,
      companyName,
    },
  } = useSelector((state: RootState) => state.dataManagerUsersReducer);

  useBreadcrumb(
    'Review',
    globalDataManagerAssessmentsReviewTable(companyName || EMPTY_FIELD)
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'added_date',
  });

  const refresh = async (
    newPage: number,
    filters?: any,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setTableLoading(true);
    const paginateData = {
      ...sorting,
      ...filters,
      page: newPage || 1,
      limit: limit || LIMIT,
      org_id: organizationId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/activitytracker/submit-forms/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total, company },
          },
        } = response;
        dispatch(
          setBreadcrumb({
            title: 'Review',
            list: globalDataManagerAssessmentsReviewTable(
              `${company?.company_name || EMPTY_FIELD}`
            ),
          })
        );
        return dispatch(
          setOrgSpecificUserList({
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
            companyName: company?.company_name || EMPTY_FIELD,
          })
        );
      }
      dispatch(
        setOrgSpecificUserList({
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
          orgId: organizationId,
          companyName: EMPTY_FIELD,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      filter_by: searchParams.get('searchBy') || UNDEFINED,
      search_str: searchParams.get('search') || UNDEFINED,
      submitted_date: searchParams.get('submittedDate')
        ? moment(searchParams.get('submittedDate')).format(
            DATE_FORMATE.YYYY_MM_DD
          )
        : UNDEFINED,
      status: searchParams.get('status') || UNDEFINED,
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
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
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
      setTableFilter({ orgSpecificUsers: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  const setFilters = (data: any) => {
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

  const {
    selectedAll,
    selected,
    handleClearAllClick,
    handleSelectAllClick,
    handleSelectSingleClick,
  } = useSelectionHandlers(list);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Review' description='' />
      <Filters
        organizationId={organizationId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
        selected={selected}
        setLoading={setLoading}
        handleClearAllClick={handleClearAllClick}
        refresh={() =>
          refresh(currentPage, filtersData, sortingData, currentLimit)
        }
      />
      <Table
        organizationId={organizationId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        reviewList={list}
        sortingData={sorting}
        paginate={paginate}
        selectedAll={selectedAll}
        selected={selected}
        handleClearAllClick={handleClearAllClick}
        handleSelectAllClick={handleSelectAllClick}
        handleSelectSingleClick={handleSelectSingleClick}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Users,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagement
    ?.globalDataManagerAssignments?.users?.list
);
