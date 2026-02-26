// Libraries
import { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import Skeleton from '@mui/material/Skeleton';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Tabs from '@/components/Tabs';
import Plans from './plans';

// Utils
import { MY_PLANS_TYPE } from '@common/constants/organization';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setMyPlanList } from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const MyPlan = ({ organizationId, userId }: any) => {
  const { getListQuery } = useApiQueries();
  const theme = useTheme();

  const isXl = useMediaQuery(theme.breakpoints.up('xl'));

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const tabParam = searchParams.get('tab');
  const currentTab = tabParam ? Number(tabParam) || 0 : 0;

  const isOrgSpecificUsers = pathname.includes('/organizations/');
  const redirectionPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/my-plan`
    : `/administration/users/${organizationId}/view/${userId}/my-plan`;

  const dispatch = useDispatch();
  const {
    myPlanList: { details, usrId },
  } = useSelector((state: RootState) => state.administrationReducer);

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);

  const getPlansList = async () => {
    setLoading(true);
    try {
      const response: any = await getListQuery(
        '/my-plan/assign-plan/admin-plan',
        {
          user_id: userId,
        }
      );
      if (response?.data?.success) {
        dispatch(
          setMyPlanList({
            details: response?.data?.data,
            usrId: userId,
          })
        );
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    if (userId === usrId) return;
    getPlansList();
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(`${redirectionPath}?tab=${value}`);
  };

  const listKeys = ['plans', 'user_plan', 'assign_plan'];
  const showKeys = [
    'Join plans not available.',
    'User plans not available.',
    'Assign plans not available.',
  ];
  const currentListKey = listKeys[activeTab] ?? listKeys[0];

  return (
    <Box>
      <Tabs
        list={MY_PLANS_TYPE}
        activeTab={activeTab}
        handleTabChange={handleTabChange}
        marginBottom={30}
      />
      {loading ? (
        <Grid container spacing={3.7}>
          {_map(Array(isXl ? 6 : 4), (_, index) => (
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 4 }} key={index}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height='180px'
                sx={{ borderRadius: '8px' }}
              />
            </Grid>
          ))}
        </Grid>
      ) : currentListKey && _isEmpty(details?.[currentListKey]) ? (
        <Typography
          fontSize={20}
          fontWeight={500}
          lineHeight={'22px'}
          color='var(--color-label)'
        >
          {showKeys[activeTab]}
        </Typography>
      ) : (
        <Plans
          userId={userId}
          activeTab={activeTab}
          list={currentListKey ? details?.[currentListKey] : []}
          setLoading={setLoading}
          refresh={getPlansList}
        />
      )}
    </Box>
  );
};

export default MyPlan;
