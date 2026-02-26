// library
import React from 'react';

// components
import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';

// utils
import { GaugeChart } from '@/components/Charts/GuageChart';

const TrekLayoutNormal = ({ data }: any) => {
  return (
    <CardStyled width='100%'>
      <ToolBar
        id='trek-layout'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <GaugeChart
        value={data?.data?.completedsteps}
        total={data?.data?.totalsteps || 0}
        remaining={data?.data?.remainsteps || 0}
        showGoal={true}
      />
    </CardStyled>
  );
};

export default TrekLayoutNormal;
