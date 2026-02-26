'use client';

import { getOneScheduleChallenge } from '@/redux/actions/oragnizationActions/Challenges';
import { useServerToast } from '@/utils/serverError';
import { useParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import { CH_BIO_TYPE, CH_TYPE } from '@common/constants/defaults';
import AddWeekSteps from './components/WeekSteps';
import MoveMoreWeeksLocations from './components/MoveMoreWeeksLocations';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import _size from 'lodash/size';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddFitnessWeek = () => {
  const { getOneQuery } = useApiQueries();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const serverErrorToast = useServerToast();
  const [challengeData, setChallengeData] = useState<any>();

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const setDefaultData = async (editId: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setChallengeData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  if (loading) {
    return <ZomoLoadingScreen />;
  }

  return (
    <Fragment>
      {challengeData?.challenge?.challenge_type === CH_TYPE.A &&
        challengeData?.challenge?.bio_challenge_type ===
          CH_BIO_TYPE.FITNESS && <AddWeekSteps challengeData={challengeData} />}

      {challengeData?.challenge?.challenge_type === CH_TYPE.A &&
        challengeData?.challenge?.bio_challenge_type ===
          CH_BIO_TYPE.MOVE_MORE && (
          <MoveMoreWeeksLocations challengeData={challengeData} />
        )}
    </Fragment>
  );
};

export default WithRole(AddFitnessWeek, modulesAccess.challenges);
