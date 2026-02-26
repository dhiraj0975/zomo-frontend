'use client';

// Libraries
import { useEffect } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import ClientInformation from './clientInformation';
import { coachDashboard } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { numberFormatter } from '@common/helpers/setCurrency';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setDashboardDetails } from '@/redux/slices/dashboardSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import {
  OrganizationIcon,
  DepartmentIcon,
  UserIcon,
  LocationIcon,
} from '@/images/dashboard';

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) =>
    !['backgroundImage', 'positionLeft'].includes(prop),
})`
  border-radius: 22px;
  background-image: url(${({ backgroundImage }: any) => backgroundImage});
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  position: relative;

  .details {
    position: absolute;
    left: ${({ positionLeft }: any) => (positionLeft ? '16px' : '24px')};
    bottom: 24px;
  }
`;

const CoachDashboard = () => {
  useBreadcrumb('Dashboard', coachDashboard);
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const dispatch = useDispatch();
  const { getDetailsWithPost } = useApiQueries();
  const serverErrorToast = useServerToast();

  const {
    dashboardDetails: { details, refetch },
  } = useSelector((state: RootState) => state.dashboardReducer);

  const refresh = async () => {
    try {
      const response: any = await getDetailsWithPost(
        '/coach/coaches/dashboard-summary'
      );
      if (response?.data?.success) {
        return dispatch(
          setDashboardDetails({
            details: response?.data?.data,
            refetch: false,
          })
        );
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (details && !refetch) return;
    refresh();
  }, []);

  const dashboardList = [
    {
      id: 1,
      title: 'Number Of Users',
      icon: <OrganizationIcon />,
      backgroundImage: '/images/dashboard/organizations_bg.png',
      value: numberFormatter(details?.user_count),
    },
    {
      id: 2,
      title: 'Coaching Sessions Completed',
      icon: <DepartmentIcon />,
      backgroundImage: '/images/dashboard/users_bg.png',
      value: numberFormatter(details?.event_complete),
    },
    {
      id: 3,
      title: 'High Risk Users Coached',
      icon: <UserIcon />,
      backgroundImage: '/images/dashboard/brokers_bg.png',
      value: numberFormatter(details?.high_risk_coach),
    },
    {
      id: 4,
      title: 'Users Who Earned Incentives',
      icon: <LocationIcon />,
      backgroundImage: '/images/dashboard/spouse_bg.png',
      value: numberFormatter(details?.task_complete),
    },
  ];

  return (
    <Box>
      <Meta title='Dashboard' description='' />
      <Grid container spacing={3}>
        {_map(dashboardList, (list: any, index: number) => (
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3 }} key={index}>
            <BoxStyled
              backgroundImage={list.backgroundImage}
              padding={{ xs: 2, xl: 3 }}
              height={{ xs: 230, xl: 245 }}
              positionLeft={!isLargeDesktop}
            >
              {list.icon}
              <Box className='details'>
                <Typography fontSize={18} color='var(--color-white)'>
                  {list.title}
                </Typography>
                <Typography fontSize={28} color='var(--color-white)'>
                  {list?.value}
                </Typography>
              </Box>
            </BoxStyled>
          </Grid>
        ))}
      </Grid>
      <ClientInformation />
    </Box>
  );
};

export default withRole(
  CoachDashboard,
  modulesAccess?.globalCoachAndCoach?.coachDashboard
);
