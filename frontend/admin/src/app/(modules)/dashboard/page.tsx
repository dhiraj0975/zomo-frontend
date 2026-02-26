'use client';

// Libraries
import { useEffect } from 'react';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { useServerToast } from '@/utils/serverError';
import { dashboard } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { numberFormatter } from '@common/helpers/setCurrency';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setDashboardDetails } from '@/redux/slices/dashboardSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { OrganizationIcon, UserIcon } from '@/images/dashboard';

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundImage'].includes(prop),
})`
  border-radius: 22px;
  background-image: url(${({ backgroundImage }: any) => backgroundImage});
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
`;

const AdminDashboard = () => {
  useBreadcrumb('Dashboard', dashboard);

  const dispatch = useDispatch();
  const { getDetailsWithPost } = useApiQueries();
  const serverErrorToast = useServerToast();

  const {
    dashboardDetails: { details, refetch },
  } = useSelector((state: RootState) => state.dashboardReducer);

  const refresh = async () => {
    try {
      const response: any = await getDetailsWithPost(
        '/organization/admin-dashboard'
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
      title: 'Organizations',
      icon: <OrganizationIcon />,
      backgroundImage: '/images/dashboard/organizations_bg.png',
      value: numberFormatter(details?.companyCount),
    },
    {
      id: 2,
      title: 'Users',
      icon: <UserIcon />,
      backgroundImage: '/images/dashboard/users_bg.png',
      value: numberFormatter(details?.userCount),
    },
    {
      id: 3,
      title: 'Spouse',
      path: '/spouse',
      icon: <UserIcon />,
      backgroundImage: '/images/dashboard/spouse_bg.png',
      value: numberFormatter(details?.spouseCount),
    },
  ];

  return (
    <Box>
      <Meta title='Dashboard' description='' />
      <Grid container spacing={3}>
        {_map(dashboardList, (list: any, index: number) => (
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }} key={index}>
            <BoxStyled
              backgroundImage={list.backgroundImage}
              padding={{ xs: 2, xl: 3 }}
              height={{ xs: 230, xl: 245 }}
            >
              {list?.icon}
              <Typography
                fontSize={18}
                color='var(--color-white)'
                marginTop={2}
              >
                Active {list?.title}
              </Typography>
              <Typography
                fontSize={28}
                color='var(--color-white)'
                marginBottom={3.75}
              >
                {list?.value}
              </Typography>
              <Typography fontSize={22} color='var(--color-white)'>
                {list?.title}
              </Typography>
            </BoxStyled>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default withRole(AdminDashboard, modulesAccess?.adminDashboard);
