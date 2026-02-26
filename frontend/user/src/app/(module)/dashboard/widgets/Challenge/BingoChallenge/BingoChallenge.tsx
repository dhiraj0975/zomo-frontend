import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import { Fragment, useEffect, useMemo, useState } from 'react';
import Tab from '@/components/Tabs';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _isEmpty from 'lodash/isEmpty';
import _findIndex from 'lodash/findIndex';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { TabPanel } from './Common';
import useDynamicHeight from '../useDynamicHeight';
import { NULL } from '@common/constants/defaults';

const StyledTab = styled(Tab)`
  .MuiButtonBase-root.MuiTab-root {
    font-size: 14px;
    color: var(--module-card-light-text-color);
  }
  .Mui-selected {
    border-bottom: 1px solid var(--primary-button-background-color);
    color: var(--primary-button-background-color) !important;
  }
  .MuiTabs-flexContainer {
    justify-content: space-between;
    font-size: 16px;
  }
`;

const BingoChallenge = ({ data }: any) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [activeTab, setActiveTab] = useState<number>(0);
  const [activeTopTab, setActiveTopTab] = useState<number | undefined>(
    undefined
  );

  const CardWeekRelation = data?.sc?.card_week_relation === 1 ? true : false;
  const HideDayLable = data?.sc?.is_hide_daylabel === 1 ? true : false;
  const BingoSelf = data?.sc?.bingo_self === 1 ? true : false;

  const tabdata = useMemo(() => {
    if (!CardWeekRelation) {
      return HideDayLable
        ? [
            { name: 'Current Card', id: 0 },
            { name: 'Blackout Cards', id: 1 },
          ]
        : [{ name: 'Current Card', id: 0 }];
    } else {
      return HideDayLable ? [{ name: 'Blackout Cards', id: 1 }] : [];
    }
  }, [CardWeekRelation, HideDayLable]);

  useEffect(() => {
    const weekNumber = data?.data?.currentweek?.includes('_')
      ? Number(_split(data?.data?.currentweek, '_')[1]) - 1
      : 0;
    const index = _findIndex(
      data?.data?.weekinfo,
      (week: any) => week?.status === 1
    );

    if (!CardWeekRelation && activeTab !== weekNumber) {
      setActiveTab(weekNumber);
    } else if (CardWeekRelation && index !== -1 && activeTab !== index) {
      setActiveTab(index);
    } else if (CardWeekRelation && activeTab === -1) {
      setActiveTab(0); // fallback to first tab
    }

    if (
      activeTopTab === undefined &&
      tabdata?.length > 0 &&
      activeTopTab !== tabdata[0]?.id
    ) {
      setActiveTopTab(tabdata[0]?.id);
    }
  }, [tabdata, activeTopTab, CardWeekRelation]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
  };

  return (
    <>
      <CardStyled width='100%'>
        <ToolBar
          id='bingo-challenge'
          currentTitle={data?.challengeDetails?.customname}
          href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
          customName='View Challenge'
        />
        {!CardWeekRelation && HideDayLable ? null : (
          <StyledTab
            list={_map(data?.data?.weekinfo, (week: any, index: any) => ({
              label: week?.name,
              icon:
                CardWeekRelation && week?.status === 1 ? (
                  <LockOutlinedIcon sx={{ fontSize: '1.125rem' }} />
                ) : !CardWeekRelation &&
                  !(
                    Number(_split(data?.data?.currentweek, '_')[1]) - 1 ===
                    index
                  ) &&
                  !(
                    Number(_split(data?.data?.currentweek, '_')[1]) - 1 >
                    index
                  ) ? (
                  <LockOutlinedIcon sx={{ fontSize: '1.125rem' }} />
                ) : (
                  NULL
                ),
            }))}
            sx={{
              '& .MuiTabs-scrollButtons': {
                '&.Mui-disabled': { opacity: 0.3 },
              },
              '& .MuiTabs-scrollButtons.Mui-disabled': {
                display: 'none',
              },
            }}
            activeTab={activeTab}
            alignItems='center'
            mt='0px'
            mb='1rem'
            tabgap='8px'
            iconPosition='end'
            orientation='horizontal'
            scrollButtons={'auto'}
            fullBorderBottom='1px solid #757575'
            handleTabChange={handleTabChange}
          />
        )}
        <Grid container spacing={2}>
          <TabPanel
            activeTopTab={activeTopTab}
            bingoData={data}
            data={data}
            activeWeek={_find(
              data?.data?.weekinfo,
              (week: { id: number }) =>
                Number(week?.id) === Number(activeTab) + 1
            )}
            CardWeekRelation={CardWeekRelation}
          />
        </Grid>
      </CardStyled>
    </>
  );
};

export default BingoChallenge;
