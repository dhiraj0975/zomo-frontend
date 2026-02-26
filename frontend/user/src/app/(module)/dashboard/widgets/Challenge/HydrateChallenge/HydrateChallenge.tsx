import { useState } from 'react';
import ToolBar from '@/components/ToolBar/ToolBar';
import Tab from '@/components/Tabs';
import CardStyled from '@/components/Card';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _slice from 'lodash/slice';
import _round from 'lodash/round';
import Cup from './NewWaterGlass';
import { useTranslation } from '@/contexts/LangContext';

const HydrateChallenge = ({ data }: any) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const transformedTabs = _map(
    _slice(data?.data?.Allentries, 0, 7),
    (label: any) => ({
      label: label?.collectionDate_Trans,
      icon: undefined,
    })
  );

  const handleTabChange = (value: any) => {
    setActiveTab(value);
  };

  const progress = _round(data?.data?.Allentries[activeTab]?.water, 2);

  const tabPanel = () => {
    return (
      <Cup
        waterLevel={(progress > 100 ? 100 : progress) || 0}
        top='20%'
        left='10%'
        todaywaterlog={`${data?.data?.Allentries[activeTab]?.water || 0}  ${t(
          'OZ Completed'
        )}`}
      />
    );
  };

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='hydrate-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Stack height={280} direction='row' spacing={{ xs: 2, md: 3, lg: 4 }}>
        <Tab
          list={transformedTabs}
          activeTab={activeTab}
          handleTabChange={handleTabChange}
          orientation='vertical'
          minheight={40}
          className='tabs-container-hydrate margin-right-10'
          mb={'0'}
          minWidth='110px'
          hoverEffect={false}
        />
        {tabPanel()}
      </Stack>
    </CardStyled>
  );
};

export default HydrateChallenge;
