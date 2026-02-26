'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import _size from 'lodash/size';

// Common Components
import LoadingScreen from '@/components/Loader';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { dataManagerAssessmentsReviewTable } from '@/utils/breadcrumbList';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationDetailsForBreadcrumb } from '@/redux/slices/commonSlice';
import { setUsersList } from '@/redux/slices/DataManager/organizationsSlice';

// API
import { useApiQueries } from '@/api';

const Users = () => {
  const params = useParams<{ organizationId: string }>();
  const organizationId = params?.organizationId
    ? parseInt(params.organizationId)
    : NULL;

  const { getOneQuery, getPaginationQuery } = useApiQueries();

  const dispatch = useDispatch();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const page: any = searchParams.get('page');
  const limit: any = searchParams.get('limit');
  const currentPage = page === NULL ? 1 : parseInt(page);
  const currentLimit = limit === NULL ? LIMIT : parseInt(limit);

  const {
    usersList: { list, paginate, filters, sorting, orgId, refetch },
  } = useSelector((state: RootState) => state.dataManagerOrganizationsReducer);
  const { organizationDetails } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'company.code',
  });

  useBreadcrumb(
    'All Users',
    dataManagerAssessmentsReviewTable({
      organizationName: organizationDetails?.company_name || EMPTY_FIELD,
    })
  );

  const refresh = async (
    newPage: number,
    sorting: any = sortingData,
    limit?: number
  ) => {
    setTableLoading(true);
    const paginateData = {
      ...sorting,
      page: newPage || 1,
      limit: limit || LIMIT,
      type: 'dataManagerAssignment',
      org_id: organizationId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-checkup/form-instructions/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        return dispatch(
          setUsersList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            filters: filters ? true : false,
            sorting: sorting,
            orgId: organizationId,
            refetch: false,
          })
        );
      }
      dispatch(
        setUsersList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: false,
          sorting: sortingData,
          orgId: organizationId,
          refetch: false,
        })
      );
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    if (_size(list) !== 0 && !refetch && organizationId === orgId) return;
    dispatch(
      setOrganizationDetailsForBreadcrumb(
        { orgId: organizationId, title: 'All Users' },
        dataManagerAssessmentsReviewTable,
        getOneQuery
      )
    );
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Users' description='' />
      <Typography variant='h2' marginBottom={3.75}>
        Users
      </Typography>
      <Table
        organizationId={organizationId}
        loading={tableLoading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        usersList={list}
        sortingData={sorting}
        paginate={paginate}
        setLoading={setTableLoading}
        refresh={(newPage: any, sorting: any, limit: any) =>
          refresh(newPage, sorting, limit)
        }
      />
    </Box>
  );
};

export default withRole(
  Users,
  modulesAccess?.globalDataManagerAndDataManager?.dataManagement
    ?.dataManagerAssignments?.users?.list
);
