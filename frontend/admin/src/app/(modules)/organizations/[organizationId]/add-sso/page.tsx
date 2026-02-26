'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Image from 'next/image';
import _map from 'lodash/map';
import clsx from 'clsx';

// Common Components
import LoadingScreen from '@/components/Loader';
import Button from '@/components/Button';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import { addSSO } from '@/utils/breadcrumbList';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { StatusSectionStyled } from '@/styles/common';
import { useErrorToast } from '@/utils/serverError';

// Redux
import { useSelector, RootState } from '@/redux/store';

const BoxStyled: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundImage'].includes(prop),
})`
  background-color: var(--color-white);
  border-radius: 15px;
  height: 220px;
  cursor: pointer;

  &:hover,
  &.active {
    box-shadow: 6px 8px 8px -2px rgba(0, 0, 0, 0.12);
  }
`;

const AddSSO = () => {
  const params = useParams<{
    organizationId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;

  useBreadcrumb('Add SSO', addSSO);

  const router = useRouter();
  const errorToast = useErrorToast('error');

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [activeSSO, setActiveSSO] = useState(0);

  const dashboardList = [
    {
      id: 1,
      image: '/images/sso/e_health.png',
      alt: 'E-Health',
      width: 185,
      height: 50,
    },
    {
      id: 2,
      image: '/images/sso/cisco.png',
      alt: 'Cisco',
      width: 165,
      height: 85,
    },
    {
      id: 3,
      image: '/images/sso/microsoft_graph.png',
      alt: 'Microsoft Graph',
      width: 160,
      height: 110,
    },
    {
      id: 4,
      image: '/images/sso/strive.png',
      alt: 'Strive',
      width: 170,
      height: 45,
    },
    {
      id: 5,
      image: '/images/sso/okta.png',
      alt: 'Okta',
      width: 160,
      height: 50,
    },
  ];

  useEffect(() => {
    if (!organizationId) {
      setLoading(true);
      return errorToast('Organization id is required.');
    }
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Add SSO' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={3.7}>
        <Grid
          size={{ xs: 12, sm: 12, md: 12, lg: 12 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          <Box>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Next'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() =>
                activeSSO &&
                router.push(`/organizations/1230/add-sso/${activeSSO}`)
              }
              width={85}
            />
          </Box>
          <Box>
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/organizations${tableFilter?.organizations || EMPTY_STRING}`
                )
              }
              width={85}
            />
          </Box>
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        {_map(dashboardList, (list: any, index: number) => (
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 2.4 }} key={index}>
            <BoxStyled
              className={clsx(
                'flex-justify-align',
                activeSSO === list?.id && 'active'
              )}
              onClick={() => setActiveSSO(list?.id)}
            >
              <Image
                className='images'
                src={list?.image}
                alt={list?.alt}
                width={list?.width}
                height={list?.height}
                priority
              />
            </BoxStyled>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default withRole(AddSSO, modulesAccess?.organizations?.addSSO);
