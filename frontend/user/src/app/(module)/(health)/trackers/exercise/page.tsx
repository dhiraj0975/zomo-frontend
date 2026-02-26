'use client';
import Tabs from '@/components/Tabs';
import { useState, useEffect } from 'react';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import { useTranslation } from '@/contexts/LangContext';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';
import { isInvalidNumber } from '@common/helpers/defaults';
import moment from 'moment';
import ExerciseAllForm from './ExerciseAllForm';
import AddedRecords from './Added-Records';
import { BUTTON_TYPE, DATE_FORMATE, NULL } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { getCurrentDate } from '@common/helpers/date';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';

let Tabtype: string; // Declaration of Tabtype

const ExerciseModule = () => {
  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['Exercise'],
    },
  });
  const tabsParams = useSearchParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [collectDate, setCollectDate] = useState<any>(null);
  const [listData, setListData] = useState<any[]>([]);
  const [statData, setStatData] = useState<any>({});
  const [pagenameListing, setPagenameListing] = useState<any>({});
  const [statRecordData, setStatRecordData] = useState<any>({});
  const [defaultDate, setDefaultDate] = useState<any>(new Date());
  const [fitbitData, setFitbitData] = useState<any>(NULL);
  const [fitbitLoading, setFitbitLoading] = useState(false);
  const [fitbitSyncDate, setFitbitSyncDate] = useState<any>(null);
  const successToast = useErrorToast('success');

  const lab_Tracker_Exercise_Tab = [
    'Walking',
    'Running',
    'Swimming',
    'Cycling',
  ];

  const fetchTableData = async (collectionDate: any, page?: number) => {
    setLoading(true);
    try {
      setDefaultDate(collectionDate);
      const listDataResponse = await getListQuery(
        'tracker/activity-feeds/paginate',
        {
          user_id: user?.id,
          collectionDate: collectionDate || moment().format('YYYY-MM-DD'),
          page: page,
        }
      );
      if (listDataResponse?.data?.success === 1) {
        const newData = Array.isArray(listDataResponse?.data?.data?.list)
          ? listDataResponse?.data?.data?.list
          : [];
        setListData((prevData) => (page ? [...prevData, ...newData] : newData));
        setPagenameListing(listDataResponse?.data?.data);

        fetchGraphStat(collectionDate);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchGraphStat: any = async (date: any) => {
    setLoading(true);
    try {
      const listStatResponse = await getListQuery(
        'tracker/activity-feeds/graph-stat',
        {
          user_id: user?.id,
          date,
        }
      );
      if (listStatResponse?.data?.success === 1) {
        setStatData(listStatResponse?.data?.data?.calenderData);
        setStatRecordData(listStatResponse?.data?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraphStat();
    setAuthorizedUser();
  }, []);

  useEffect(() => {
    fetchTableData(collectDate, 1);
  }, [collectDate]);

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < lab_Tracker_Exercise_Tab.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    switch (value) {
      case 1:
        Tabtype = 'Running';
        break;
      case 2:
        Tabtype = 'Swimming';
        break;
      case 3:
        Tabtype = 'Cycling';
        break;
      default:
        Tabtype = 'Walking';
        break;
    }
    router.push(`/trackers/exercise/?tab=${value}/?Exercise=${Tabtype}`);
  };

  const transformedTabs = _map(lab_Tracker_Exercise_Tab, (label) => ({
    label: t(label),
    icon: undefined,
  }));

  // Function to set the authorized user details if already present
  const setAuthorizedUser = async () => {
    setFitbitLoading(true);
    try {
      const response: any = await getOneQuery(
        '/tracker/authorized-users/get-one',
        { user_id: user?.id }
      );
      if (response?.data?.data) {
        setFitbitData(response?.data?.data);
        return setFitbitLoading(false);
      }
      setFitbitLoading(false);
    } catch (error) {
      setFitbitLoading(false);
      return serverErrorToast(error);
    }
  };

  // Function to sync Fitbit data
  const syncFitbitData = async () => {
    setFitbitLoading(true);
    try {
      const response: any = await addUpdateQuery(
        '/tracker/authorized-users/daily-steps',
        {
          date: fitbitSyncDate || getCurrentDate(DATE_FORMATE.YYYY_MM_DD),
        }
      );
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        fetchGraphStat(fitbitSyncDate);
        fetchTableData(fitbitSyncDate, 1);
      }
      setFitbitLoading(false);
    } catch (error) {
      setFitbitLoading(false);
      return serverErrorToast(error);
    }
  };

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return (
          <ExerciseAllForm
            Tabtype={'Running'}
            activityTypeId={16}
            listData={listData}
            pagenameListing={pagenameListing}
            graphData={statData}
            graphRecordData={statRecordData}
            refresh={fetchTableData}
            refreshMonth={setFitbitSyncDate}
            defaultDate={defaultDate}
          />
        );
      case 2:
        return (
          <ExerciseAllForm
            Tabtype={'Swimming'}
            activityTypeId={18}
            listData={listData}
            pagenameListing={pagenameListing}
            graphData={statData}
            graphRecordData={statRecordData}
            refresh={fetchTableData}
            refreshMonth={setFitbitSyncDate}
            defaultDate={defaultDate}
          />
        );
      case 3:
        return (
          <ExerciseAllForm
            Tabtype={'Cycling'}
            activityTypeId={17}
            listData={listData}
            pagenameListing={pagenameListing}
            graphData={statData}
            graphRecordData={statRecordData}
            refresh={fetchTableData}
            refreshMonth={setFitbitSyncDate}
            defaultDate={defaultDate}
          />
        );
      default:
        return (
          <ExerciseAllForm
            Tabtype={'Walking'}
            activityTypeId={15}
            listData={listData}
            pagenameListing={pagenameListing}
            graphData={statData}
            graphRecordData={statRecordData}
            refresh={fetchTableData}
            refreshMonth={setFitbitSyncDate}
            defaultDate={defaultDate}
            listReset={() => setListData([])}
          />
        );
    }
  };

  return (
    <UserContainer pageTitle={'Exercise'} plugin={'Trackers'}>
      <CardStyled
        ModelTitle={`${t(
          `Trackers_${user?.org_id}`,
          matchedTitlesMap['Trackers'] || 'Trackers'
        )} - ${t(
          `Exercise_${user?.org_id}`,
          matchedTitlesMap['Exercise'] || 'Exercise'
        )}`}
        // ${t(transformedTabs[activeTab]?.label ?? '')}
      >
        <Stack direction='row' alignItems='center' mb={3} gap={1}>
          <InfoIcon
            sx={{
              fontSize: '1.75rem',
              fill: 'var(--theme-color)',
              marginBottom: '4px',
            }}
          />{' '}
          <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
            {t(
              'TRACKERS_EXERCISE_INFO_TEXT',
              'Select your activity (Walking, Running, Swimming, or Cycling), enter Start Time, Duration, Distance, and Calories, then log your workout. View your daily totals in the calendar, review past entries in Activity History, and track best and worst days under Records'
            )}
            .
          </Typography>
        </Stack>
        {fitbitData && (
          <Stack direction={'row'} justifyContent={'flex-end'}>
            <Button
              type={BUTTON_TYPE.BUTTON}
              loading={fitbitLoading}
              text='Sync Fitbit'
              onClick={syncFitbitData}
              width={'fit-content'}
            />
          </Stack>
        )}
        {/* <Tabs
          list={transformedTabs}
          activeTab={activeTab}
          handleTabChange={handleTabChange}
          Justifycontent='center'
          fullBorderBottom='1px solid var(--input-border-color)'
          indicator
          minheight={0}
        /> */}

        {/* {tabPanel()} */}
        <ExerciseAllForm
          Tabtype={
            activeTab === 0
              ? 'Walking'
              : activeTab === 1
              ? 'Running'
              : activeTab === 2
              ? 'Swimming'
              : 'Cycling'
          }
          activityTypeId={15}
          listData={listData}
          pagenameListing={pagenameListing}
          graphData={statData}
          graphRecordData={statRecordData}
          refresh={fetchTableData}
          refreshMonth={setFitbitSyncDate}
          defaultDate={defaultDate}
          listReset={() => setListData([])}
        />
      </CardStyled>
      <AddedRecords
        calendarDate={collectDate}
        feedListData={listData}
        refreshList={fetchTableData}
        graphRecordStatData={statRecordData}
        defaultDate={defaultDate}
        pagenameListing={pagenameListing}
      />
    </UserContainer>
  );
};

export default ExerciseModule;
