'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';

// Common Components
import Button from '@/components/Button';
import Tabs from '@/components/Tabs';
import ClientInformation from './clientInformation';
import OrganizationInformation from './organizationInformation';
import { globalCoachDashboard } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SCREEN_SOLUTION,
  NULL,
} from '@common/constants/defaults';
import { handleTabChange } from '@common/helpers/defaults';
import { GLOBAL_COACH_DASHBOARD_TYPE } from '@common/constants/organization';
import { StatusSectionStyled } from '@/styles/common';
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

const GlobalCoachDashboard = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { getDetailsWithPost } = useApiQueries();
  const serverErrorToast = useServerToast();
  const searchParams = useSearchParams();

  useBreadcrumb('Dashboard', globalCoachDashboard);
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const {
    dashboardDetails: { details, refetch },
  } = useSelector((state: RootState) => state.dashboardReducer);

  const [loadInformation, setLoadInformation] = useState(false);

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
      title: 'Total Active Coach',
      icon: <OrganizationIcon />,
      backgroundImage: '/images/dashboard/organizations_bg.png',
      value: numberFormatter(details?.coach_count),
    },
    {
      id: 2,
      title: 'Average Assign Org To Coach',
      icon: <DepartmentIcon />,
      backgroundImage: '/images/dashboard/users_bg.png',
      value: numberFormatter(details?.total_assign),
    },
    {
      id: 3,
      title: 'Average Event Completed',
      icon: <UserIcon />,
      backgroundImage: '/images/dashboard/brokers_bg.png',
      value: numberFormatter(details?.event_complete),
    },
    {
      id: 4,
      title: 'High Risk Users Coached',
      icon: <LocationIcon />,
      backgroundImage: '/images/dashboard/spouse_bg.png',
      value: numberFormatter(details?.risk_user_count),
    },
  ];

  const TabPanel: any = (() => {
    switch (currentTab) {
      case 1:
        return (
          <OrganizationInformation
            activeTab={currentTab}
            loadInformation={loadInformation}
            setLoadInformation={setLoadInformation}
          />
        );
      default:
        return (
          <ClientInformation
            activeTab={currentTab}
            loadInformation={loadInformation}
            setLoadInformation={setLoadInformation}
          />
        );
    }
  })();

  return (
    <Box>
      <Meta title='Dashboard' description='' />
      <Grid container spacing={3} marginBottom={3.75}>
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
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid size={{ xs: 8, sm: 8, md: 8, lg: 8 }}>
          <Tabs
            list={GLOBAL_COACH_DASHBOARD_TYPE}
            activeTab={currentTab}
            handleTabChange={(value: number) =>
              router.push(handleTabChange('/global-coach-dashboard', value))
            }
          />
        </Grid>
        <Grid
          size={{ xs: 4, sm: 4, md: 4, lg: 4 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Button
            type={BUTTON_TYPE.SUBMIT}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Load Data'
            backgroundColor='var(--color-button-background-alt)'
            borderColor='var(--color-button-background-alt)'
            onClick={() => setLoadInformation(!loadInformation)}
            width={100}
          />
        </Grid>
      </Grid>
      {TabPanel}
    </Box>
  );
};

export default withRole(
  GlobalCoachDashboard,
  modulesAccess?.globalCoachAndCoach?.globalCoachDashboard
);
