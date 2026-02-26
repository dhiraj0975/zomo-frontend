'use client';
// React and State Management
import React, { useState } from 'react';

// Components
import CardStyled from '@/components/Card';
import ChallengesHeader from '../../components/ChallengesHeader';
import Tab from '@/components/Tabs';
import RightSideComponent from './component/RightSideComponent';

// Material-UI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Next.js
import { useRouter } from 'next/navigation';

// Utils
import _map from 'lodash/map';
import _find from 'lodash/find';

// Styles
import styled from '@emotion/styled';
import { useTranslation } from '@/contexts/LangContext';

const StyledTab = styled(Tab)`
  margin-top: 0px !important;
  .MuiButtonBase-root.MuiTab-root {
    min-height: 70px;
    background-color: var(--module-card-back-color);
    margin-bottom: 16px;
    border-radius: 8px;
    font-size: 1.5rem;
    font-weight: 500;
  }
  .completed {
    background-color: var(--primary-button-background-color) !important;
    color: var(--primary-button-text-color) !important;
  }
`;

interface TabPanelProps {
  value: number;
  index: number | any;
  children: React.ReactNode;
}

const TabPanel: React.FC<TabPanelProps> = ({ value, index, children }) => {
  return (
    <div role='tabpanel' hidden={value !== index}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
};

const A_FitnessChallenge = ({ data, refreshList }: any) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const router = useRouter();

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(
      `/my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}/?tab=${value}`
    );
  };

  // Prepare the LeftSideComponent data
  const LeftWeekList: any = _map(data?.data?.weekinfo, (week: any, key) => {
    return {
      label: `${t('Week')} ${week?.week}`,
      values: week,
      status: week?.status,
    };
  });

  // Find the currently active data for the RightSideComponent
  const RightData = _find(
    LeftWeekList,
    (week, index: any) => index === activeTab
  )?.values;

  return (
    <div>
      <ChallengesHeader data={data} />
      <CardStyled
        usedFor={'challenge'}
        responseData={data}
        IncardTitle={`TRACKING`}
      >
        <Grid container spacing={3} mt={2} columns={{ xs: 4, sm: 8, md: 12 }}>
          <Grid size={{ xs: 3 }}>
            <StyledTab
              className={'tabicon'}
              list={LeftWeekList}
              activeTab={activeTab}
              alignItems='center'
              orientation='vertical'
              handleTabChange={(index) => handleTabChange(index)}
              hoverEffect={false}
            />
          </Grid>
          <Grid size={{ xs: 9 }}>
            {_map(LeftWeekList, (week, index) => {
              return (
                <TabPanel value={activeTab} index={index} key={week?.label}>
                  <RightSideComponent
                    data={RightData}
                    allData={data}
                    refreshList={refreshList}
                  />
                </TabPanel>
              );
            })}
          </Grid>
        </Grid>
      </CardStyled>
    </div>
  );
};

export default A_FitnessChallenge;
