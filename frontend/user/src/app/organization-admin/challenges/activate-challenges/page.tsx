'use client';

import PageContainer from '@/components/Container/pageContainer';
import { getChallengesList } from '@/redux/actions/oragnizationActions/Challenges';
import { EMPTY_ARRAY } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import { useRouter } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { challengeIcons } from '@common/mocks/challenges';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import FallbackImage from '@/components/FallBackImage';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

const StyledCard = styled(Stack)`
  height: 100%;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border-radius: 12px;
  background-color: var(--body-background-color);
  cursor: pointer;

  &:hover {
    background-color: var(--primary-button-back-opacity);
  }

  & img {
    border-radius: 50%;
    object-fit: scale-down;
  }
`;

const Challenges = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeChallenges, setActiveChallenges] = useState(EMPTY_ARRAY);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();

  useEffect(() => {
    getChallenges();
  }, []);

  const getChallenges = async () => {
    setLoading(true);
    const res = await getChallengesList(getListQuery, {
      org_id: user.org_id,
    });

    if (res?.success === 1) {
      setActiveChallenges(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Activate a Challenge'
      plugin='Challenge'
    >
      <Grid container spacing={'24px'}>
        {loading ? (
          _map(new Array(6), (_, index) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
                xl: 2,
              }}
              sx={{
                justifyContent: 'center',
              }}
            >
              <StyledCard>
                <Skeleton variant='circular' width={136} height={136} />
                <Skeleton variant='rectangular' width={'100%'} />
              </StyledCard>
            </Grid>
          ))
        ) : _isEmpty(activeChallenges) ? (
          <Stack width={'100%'} alignItems={'center'}>
            <NoDataFoundSvg line1='No Active Challenge' line2='Found' />
          </Stack>
        ) : (
          _map(activeChallenges, (challenge: any, index: any) => (
            <Grid
              key={index}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
                xl: 2,
              }}
              sx={{
                justifyContent: 'center',
              }}
            >
              <StyledCard
                onClick={() => {
                  router.push(
                    `${ORG_ROUTE.ACTIVATE_CHALLENGES}/${challenge.id}`
                  );
                }}
              >
                <FallbackImage
                  src={
                    parseInt(challenge.logo)
                      ? _find(challengeIcons, {
                          id: parseInt(challenge.logo),
                        })?.icon
                      : challenge.logo
                  }
                  alt='Challenge'
                  height={136}
                  width={136}
                  sx={{
                    width: '8.5rem',
                    height: '8.5rem',
                  }}
                />
                <Typography
                  variant='body1'
                  fontWeight={500}
                  textAlign={'center'}
                  sx={{
                    wordBreak: 'break-all',
                  }}
                >
                  {challenge.challenge_name}
                </Typography>
              </StyledCard>
            </Grid>
          ))
        )}
      </Grid>
    </PageContainer>
  );
};

export default WithRole(Challenges, modulesAccess.challenges);
