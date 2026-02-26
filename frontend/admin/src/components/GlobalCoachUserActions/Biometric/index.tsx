// Libraries
import { useState, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Filters from './filters';
import Table from './table';
import FormsTable from './formsTable';

// Utils
import {
  UNDEFINED,
  EMPTY_ARRAY,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { checkIsFilterEmpty } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setBiometricDetails } from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const Biometrics = ({ organizationId, userId }: any) => {
  const { getPaginationQuery } = useApiQueries();

  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const isOrgSpecificUsers = pathname.includes('/organizations/');
  const redirectionPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/biometric`
    : `/administration/users/${organizationId}/view/${userId}/biometric`;

  const dispatch = useDispatch();
  const {
    biometricDetails,
    biometricDetails: { list, paginate, filters, sorting, refetch, usrId },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [filtersFlag, setFiltersFlag] = useState(false);
  const [filtersData, setFiltersData] = useState(UNDEFINED);
  const [sortingData] = useState({
    order: 'DESC',
    order_by: 'id',
  });

  const getFormsDetails = (data: any) => {
    return {
      tobaccoAffidavit: [
        { title: 'Requirements', value: 'Status' },
        { title: 'Tobacco Status', value: data?.tobacco_status },
        { title: 'Date Form Received', value: data?.tobacco_date_from },
        { title: 'Tobacco User', value: data?.tobacco_user },
        { title: 'Expiration Date', value: data?.tobacco_expiration_date },
      ],
      preventiveDentalCare: [
        { title: 'Requirements', value: 'Status' },
        { title: 'Visit Status', value: data?.dentists_status },
        { title: 'Date Form Received', value: data?.dentists_date_from },
        { title: 'Expiration Date', value: data?.preventative_date },
      ],
      preventativeEyeCare: [
        { title: 'Requirements', value: 'Status' },
        { title: 'Visit Status', value: data?.optometrist_status },
        { title: 'Date Form Received', value: data?.optometrist_date_from },
        { title: 'Expiration Date', value: data?.preventative_date },
      ],
    };
  };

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
      user_id: userId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-checkup/biometrics/health-data',
        paginateData
      );
      setTableLoading(false);
      setFormLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: {
              list: { list, page, pages, limit, total },
            },
          },
        } = response;
        return dispatch(
          setBiometricDetails({
            ...getFormsDetails(response?.data?.data),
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
            usrId: userId,
          })
        );
      }
      dispatch(
        setBiometricDetails({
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
          usrId: userId,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      setFormLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultFilters = () => {
    const filters: any = {
      search_str: searchParams.get('search') || UNDEFINED,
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
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    const defaultFilters = setDefaultFilters();
    const checkFilters =
      (!defaultFilters && filters) || paginate?.page !== currentPage;
    if (_size(list) !== 0 && !checkFilters && !refetch && userId === usrId)
      return;
    setFormLoading(true);
    refresh(currentPage, defaultFilters, sortingData, currentLimit);
  }, []);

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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Filters
        redirectionPath={redirectionPath}
        organizationId={organizationId}
        userId={userId}
        filtersFlag={filtersFlag}
        apply={setFilters}
        reset={resetFilters}
      />
      <Table
        redirectionPath={redirectionPath}
        userId={userId}
        loading={tableLoading}
        filtersFlag={filtersFlag}
        currentPage={currentPage}
        currentLimit={currentLimit}
        biometricsList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, filtersData, sorting, limit)
        }
      />
      <FormsTable
        organizationId={organizationId}
        loading={formLoading}
        biometricDetails={biometricDetails}
      />
    </Box>
  );
};

export default Biometrics;
