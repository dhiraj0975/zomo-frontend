'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

// Common Components
import LoadingScreen from '@/components/Loader';
import Table from './table';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { coachAssessmentsTable } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setAssignCoachList } from '@/redux/slices/administrationSlice';

// Hook
import useAuth from '@/contexts/useAuth';

// API
import { useApiQueries } from '@/api';

const Assessments = () => {
  const params = useParams<{ coachId: string }>();
  const coachId = params?.coachId ? parseInt(params?.coachId) : NULL;

  const { getPaginationQuery } = useApiQueries();
  const { user } = useAuth();

  useBreadcrumb('Assigned Users', coachAssessmentsTable);
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const { assignCoachList } = useSelector(
    (state: RootState) => state.administrationReducer
  );

  const [loading, setLoading] = useState(false);
  const [tableLoading, setTableLoading] = useState(false);

  const refresh = async () => {
    setTableLoading(true);
    const paginateData = {
      user_id: coachId,
    };
    try {
      const response: any = await getPaginationQuery(
        '/coach/coaches/assign-coach-list',
        paginateData
      );
      setTableLoading(false);
      if (response?.data?.success) {
        return dispatch(setAssignCoachList(response?.data?.data));
      }
      dispatch(setAssignCoachList(EMPTY_ARRAY));
      serverErrorToast(response);
    } catch (error) {
      setTableLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!coachId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
    refresh();
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Assigned Users' description='' />
      <Typography variant='h2' marginBottom={3.75}>
        Assign Coach
      </Typography>
      <Table loading={tableLoading} assignCoachList={assignCoachList} />
    </Box>
  );
};

export default withRole(
  Assessments,
  modulesAccess?.globalCoachAndCoach?.administration?.coaches?.assessments
);
