'use client';
import Tabs from '@/components/Tabs';
import { NULL } from '@common/constants/defaults';
import { useState, useEffect, Fragment } from 'react';
import CardStyled from '@/components/Card';
import FoodLog from './tabs/food-log';
import WaterLog from './tabs/water-log';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import { useServerToast } from '@/utils/serverError';
import Food_Accordi_Graph from './tabs/additions/food-accordi-graph';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import Water_Accordi_Graph from './tabs/additions/water_accordi_graph';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { isInvalidNumber } from '@common/helpers/defaults';
import moment from 'moment';
import UserContainer from '@/components/Container/userContainer';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import TrackerLayout from '../Components/TrackerLayout';
import PieChart from './tabs/additions/Graph';
import { DateRangePicker } from '@/styles/common';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import Cup from '@/app/(module)/dashboard/widgets/Challenge/HydrateChallenge/NewWaterGlass';

const NutritionModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['Nutrition'],
    },
  });
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const searchTab = tabsParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    searchTab ? parseInt(searchTab, 10) : 0
  );

  const [loading, setLoading] = useState(false);
  const trackerLogDate: any = tabsParams.get('logDate');
  const [date, setDate] = useState(trackerLogDate || moment());
  const [expanded, setExpanded] = useState<any>('1');
  const [foodList, setFoodList] = useState({});
  const [data, setData] = useState<any>([]);
  const { user } = useAuth();
  const [foolListloading, setfoolListloading] = useState(false);
  const [waterList, setWaterList] = useState([]);
  const [waterConsume, setWaterConsume] = useState(0);
  const [onChangeStartDate, setOnChangeStartDate] = useState<any>(date);
  const [startOpen, setStartOpen] = useState(false);
  const [startDate, setStartDate] = useState<any>(null);
  const [endDate, setEndDate] = useState<any>(null);

  const Nutrition_tabs_example = ['Food Log', 'Water Log'];

  const fetchFoodFeedData = async (
    mealTypeId = expanded,
    user_id = user?.id,
    logDate: any = date || new Date().toISOString().split('T')[0]
  ) => {
    setfoolListloading(true);
    try {
      const response = await getListQuery('tracker/food-feeds/list', {
        mealTypeId,
        user_id,
        logDate,
      });

      if (response?.data?.success === 1) {
        setFoodList(response?.data?.data);
        setfoolListloading(false);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setfoolListloading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < Nutrition_tabs_example.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const getGraphData = async (nDate?: any) => {
    try {
      setLoading(true);
      const getGraphData: any = await getListQuery(
        'tracker/food-feeds/graph-stat',
        {
          logDate: nDate || date || new Date().toISOString().split('T')[0],
        }
      );
      if (getGraphData?.data?.success == 1) {
        setLoading(false);
        // setData(getGraphData?.data?.data);
        setData([
          { name: 'Carbs', value: getGraphData?.data?.data?.totalCarbs },
          { name: 'Fats', value: getGraphData?.data?.data?.totalFat },
          {
            name: 'Proteins',
            value: getGraphData?.data?.data?.totalProtein,
          },
        ]);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (activeTab === 1) {
      getGraphData();
      fatchListData();
    } else {
      getGraphData(
        trackerLogDate || date || new Date().toISOString().split('T')[0]
      );
      fetchFoodFeedData(
        expanded,
        user?.id,
        date || new Date().toISOString().split('T')[0]
      );
    }
  }, [activeTab]);

  const fatchListData: any = async (
    user_id = user?.id,
    logDate = date ||
      (trackerLogDate && moment(trackerLogDate).format('YYYY-MM-DD')) ||
      new Date().toISOString().split('T')[0]
  ) => {
    try {
      setfoolListloading(true);
      const response = await getListQuery('tracker/food-feeds/list', {
        name: 'Water',
        user_id: user_id,
        logDate: logDate || new Date().toISOString().split('T')[0],
      });

      if (response?.data?.success === 1) {
        setfoolListloading(false);
        setWaterList(response?.data?.data?.list);
        setWaterConsume(response?.data?.data?.totalWaterConsume);
      }
    } catch (error) {
      setfoolListloading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (trackerLogDate) {
      getGraphData(trackerLogDate);
      fatchListData(user?.id, trackerLogDate);
    }
  }, []);

  const handleTabChange = (value: number) => {
    setActiveTab(value);

    router.push(`/trackers/nutrition/?tab=${value}`);
    if (trackerLogDate) {
      fetchFoodFeedData(expanded, user?.id);
    }
  };

  const transformedTabs = _map(Nutrition_tabs_example, (label) => ({
    label: t(label),
    icon: undefined,
  }));

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return (
          <WaterLog
            selectedData={date}
            waterList={waterList}
            fetchFoodFeedData={fetchFoodFeedData}
            waterConsume={waterConsume}
            refreshData={fatchListData}
            refresh={fatchListData}
          />
        );
      default:
        return (
          <FoodLog
            selectedData={date}
            foodList={foodList}
            fetchFoodFeedData={fetchFoodFeedData}
            refreshGaphData={getGraphData}
            foolListloading={foolListloading}
            waterConsumed={waterConsume}
          />
        );
    }
  };

  return (
    <Fragment>
      <UserContainer pageTitle={'Nutrition'} plugin={'Trackers'}>
        <CardStyled
          ModelTitle={
            <Grid container spacing={2} justifyContent={'space-between'}>
              <Grid>
                {`${t(
                  `Trackers_${user?.org_id}`,
                  matchedTitlesMap['Trackers'] || 'Trackers'
                )} - ${t(
                  `Nutrition_${user?.org_id}`,
                  matchedTitlesMap['Nutrition'] || 'Nutrition'
                )}`}
              </Grid>
              <Grid>
                <Stack direction={'row'} alignItems={'center'}>
                  <FilterAltIcon
                    fontSize='small'
                    sx={{
                      mr: 0.5,
                      mb: 0.5,
                    }}
                  />
                  <Typography
                    variant='caption'
                    fontWeight={400}
                    display={{ xs: 'none', md: 'block' }}
                    color='var(--card-text-color)'
                  >
                    {t('Select Date')} :&nbsp;
                  </Typography>
                  <DateRangePicker
                    views={['year', 'month', 'day']}
                    format='MMM D, YYYY'
                    value={moment(onChangeStartDate)}
                    disableFuture={true}
                    onChange={(value: any) => {
                      setOnChangeStartDate(value);
                      setDate(value?.format('YYYY-MM-DD') || NULL);
                      router.push(
                        `/trackers/nutrition/?tab=${activeTab}&logDate=${
                          value?.format('YYYY-MM-DD') || NULL
                        }`
                      );
                      if (activeTab === 0) {
                        fetchFoodFeedData(
                          expanded,
                          user?.id,
                          value?.format('YYYY-MM-DD') || NULL
                        );
                        getGraphData(value?.format('YYYY-MM-DD') || NULL);
                      } else {
                        setOnChangeStartDate(value);
                        fatchListData(
                          user?.id,
                          value?.format('YYYY-MM-DD') || NULL
                        );
                      }
                    }}
                    onAccept={(newValue: any) => {
                      setStartDate(newValue);
                      if (moment(endDate).isBefore(newValue)) {
                        setEndDate(newValue);
                      }
                    }}
                    open={startOpen}
                    onOpen={() => setStartOpen(true)}
                    onClose={() => setStartOpen(false)}
                    slotProps={{
                      textField: {
                        InputProps: {
                          sx: {
                            '&& span': {
                              backgroundColor: 'transparent', // Remove background color
                              '&::selection': {
                                background: 'transparent', // Hide text selection background
                                color: 'var(--theme-color)',
                              },
                            },
                          },
                        },
                        onClick: () => {
                          setStartOpen(true);
                        },
                        onKeyDown: (e: any) => {
                          e.preventDefault();
                        },
                      },
                    }}
                  />
                </Stack>
              </Grid>
            </Grid>
          }
        >
          <TrackerLayout
            infoText={
              activeTab === 0
                ? t(
                    'TRACKERS_NUTRITION_FOOD_INFO_TEXT',
                    'Search and add your food with quantity and meal time, then log your entry. View nutrient breakdown (Carbs, Fats, Proteins) in the graphs and review all past entries under Activity History'
                  )
                : t(
                    'TRACKERS_NUTRITION_WATER_INFO_TEXT',
                    'Log your water intake by selecting the amount (fl oz, ml, cups, etc.) and submit your entry. View your daily intake in the graphs and review all past logs under the Activity History section'
                  )
            }
            pageTabs={
              <Tabs
                list={transformedTabs}
                activeTab={activeTab}
                fullBorderBottom='1px solid var(--input-border-color)'
                handleTabChange={handleTabChange}
                indicator={true}
                mt={'0'}
              />
            }
            addForm={tabPanel()}
            IncardTitle={
              activeTab === 0 ? 'Macro Breakdown' : 'Water Consumption'
            }
            logGraph={
              activeTab === 0 ? (
                <PieChart height={260} width={260} key={50} data={data} />
              ) : (
                <Stack
                  height={'100%'}
                  justifyContent={'center'}
                  alignItems={{ xs: 'center', md: 'start' }}
                >
                  <Cup
                    waterLevel={50}
                    left={{ xs: '-50px', sm: '-100px', md: '15%' }}
                    todaywaterlog={`${waterConsume || 0} ${t('OZ Consumed')}`}
                  />
                </Stack>
              )
            }
            logTable={
              <Fragment>
                {activeTab === 0 ? (
                  <Food_Accordi_Graph
                    selectedData={{
                      selectedData: date,
                    }}
                    fetchFoodFeedData={(
                      mealTypeId = expanded,
                      user_id = user?.id,
                      logDate = date || NULL
                    ) => fetchFoodFeedData(mealTypeId, user_id, logDate)}
                    foodList={foodList}
                    getGraphData={getGraphData}
                    data={data}
                    refreshData={(
                      mealTypeId = expanded,
                      user_id = user?.id,
                      logDate = date || NULL
                    ) => fetchFoodFeedData(mealTypeId, user_id, logDate)}
                    getLoading={foolListloading}
                    getPanelId={(value: any) => setExpanded(value)}
                  />
                ) : (
                  <Water_Accordi_Graph
                    loading={loading}
                    waterList={waterList}
                    date={date}
                    refreshData={fatchListData}
                    waterConsume={waterConsume}
                  />
                )}
              </Fragment>
            }
          />
        </CardStyled>
      </UserContainer>
    </Fragment>
  );
};

export default NutritionModule;
