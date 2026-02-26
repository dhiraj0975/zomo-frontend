'use client';

// Libraries
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import { physicianDashboard } from '@/utils/breadcrumbList';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { SCREEN_SOLUTION } from '@common/constants/defaults';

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

const physicianDashboardList = [
  {
    id: 1,
    title: 'Pending Emails',
    icon: <OrganizationIcon />,
    backgroundImage: '/images/dashboard/organizations_bg.png',
  },
  {
    id: 2,
    title: 'Pending Chat',
    icon: <DepartmentIcon />,
    backgroundImage: '/images/dashboard/users_bg.png',
  },
  {
    id: 3,
    title: 'Active Clients',
    icon: <UserIcon />,
    backgroundImage: '/images/dashboard/brokers_bg.png',
  },
  {
    id: 4,
    title: 'Users Who Earned Incentives',
    icon: <LocationIcon />,
    backgroundImage: '/images/dashboard/spouse_bg.png',
  },
];

const Dashboard = () => {
  useBreadcrumb('Dashboard', physicianDashboard);
  const isLargeDesktop = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);

  return (
    <Box>
      <Meta title='Dashboard' description='' />
      <Grid container spacing={3}>
        {_map(physicianDashboardList, (list: any, index: number) => (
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
                  25 %
                </Typography>
              </Box>
            </BoxStyled>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default withRole(Dashboard, modulesAccess?.physician?.dashboard);
