'use client';

import { useLayoutEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import CardStyled from '@/components/Card';
import Grid from '@mui/material/Grid';
import { useTranslation } from '@/contexts/LangContext';
import { ChallengeLoader } from '../join-challenges/ChallengeLoader';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import useAuth from '@/contexts/useAuth';

const MyChallengeModule = () => {
  const router = useRouter();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const { user } = useAuth();

  useLayoutEffect(() => {
    setLoading(true);
    return router.push('/join-challenges');
  }, []);

  return (
    <CardStyled
      ModelTitle={
        <Grid container spacing={2} justifyContent={'space-between'}>
          <Grid>
            {t(
              `Challenges_${user?.org_id}`,
              matchedTitlesMap['Challenges'] || 'Challenges'
            )}{' '}
          </Grid>
        </Grid>
      }
      minHeight={'350px'}
    >
      {loading && (
        <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
          <ChallengeLoader />
        </Grid>
      )}
    </CardStyled>
  );
};

export default MyChallengeModule;
