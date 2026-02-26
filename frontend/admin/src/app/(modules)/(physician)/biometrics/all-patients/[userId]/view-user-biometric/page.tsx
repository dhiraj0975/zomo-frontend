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
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { viewUserBiometricTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setBreadcrumb } from '@/redux/slices/commonSlice';
import { setUserBiometricsList } from '@/redux/slices/physicianSlice';

// API
import { useApiQueries } from '@/api';

const ViewUserBiometric = () => {
  const params = useParams<{ userId: string }>();
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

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
    userBiometricsList: { list, paginate, filters, sorting, usrId, refetch },
  } = useSelector((state: RootState) => state.physicianReducer);

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);
  const [sortingData] = useState({
    order: 'ASC',
    order_by: 'biometrics.user_id',
  });

  useBreadcrumb(
    'Biometrics',
    viewUserBiometricTable(
      `${
        _size(list) > 0 && userId === usrId
          ? list[0]?.user?.full_name
          : EMPTY_FIELD
      }`
    )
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
      user_id: userId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/health-checkup/biometrics/paginate',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        dispatch(
          setBreadcrumb({
            title: 'Biometrics',
            list: viewUserBiometricTable(
              `${list[0]?.user?.full_name || EMPTY_FIELD}`
            ),
          })
        );
        return dispatch(
          setUserBiometricsList({
            list,
            paginate: {
              page,
              pages,
              limit,
              total,
            },
            filters: filters ? true : false,
            sorting: sorting,
            usrId: userId,
            refetch: false,
          })
        );
      }
      dispatch(
        setUserBiometricsList({
          list: EMPTY_ARRAY,
          paginate: {
            page: 1,
            pages: 0,
            limit: LIMIT,
            total: 0,
          },
          filters: false,
          sorting: sortingData,
          usrId: userId,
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
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    if (_size(list) !== 0 && !refetch && userId === usrId) return;
    refresh(currentPage, sortingData, currentLimit);
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='User Biometrics Details' description='' />
      <Typography variant='h2' marginBottom={3.75}>
        Biometrics Details
      </Typography>
      <Table
        loading={tableLoading}
        currentPage={currentPage}
        currentLimit={currentLimit}
        userBiometricsList={list}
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
  ViewUserBiometric,
  modulesAccess?.physician?.biometrics?.allPatients?.viewUserBiometric?.list,
  [1]
);
