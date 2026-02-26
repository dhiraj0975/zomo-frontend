'use client';
import Tabs from '@/components/Tabs';
import { useState, useEffect } from 'react';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams } from 'next/navigation';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import RecordTableData from './recordTableData';
import UserContainer from '@/components/Container/userContainer';
import { useTranslation } from '@/contexts/LangContext';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { isInvalidNumber } from '@common/helpers/defaults';
import { getProfileDetails } from '@/redux/slices/userProfileSlice';
import _isEmpty from 'lodash/isEmpty';
import MeasurementAllForm from './measurementAllForm';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import InfoIcon from '@mui/icons-material/Info';

const MeasurementsModule = () => {
  const { getListQuery, getDetails } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['Measurements'],
    },
  });
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [activeTab, setActiveTab] = useState(0);
  const { matchedTitlesMap } = NavbarMenuFilter();

  const [loading, setLoading] = useState(false);
  const [bodyFeedListData, setBodyFeedListData] = useState({});
  const [bodyFeedListLoading, setBodyFeedListLoading] = useState(false);
  const { user } = useAuth();
  const { profileData } = useSelector((state: RootState) => state.userProfile);
  const lab_Tracker_Measurements_Tab = [
    'Jackson/Pollock 7',
    'Jackson/Pollock 3',
  ];

  const fetchBodyFeedList: any = async (method: any) => {
    setLoading(true);
    try {
      setBodyFeedListLoading(true);
      const listDataResponse = await getListQuery('tracker/body-feeds/list', {
        userId: user?.id,
        method,
      });
      if (listDataResponse?.data?.success === 1) {
        setBodyFeedListLoading(false);
        setBodyFeedListData(listDataResponse?.data?.data);
      }
    } catch (error) {
      setBodyFeedListLoading(false);
      serverErrorToast(error);
    } finally {
      setBodyFeedListLoading(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (_isEmpty(profileData)) dispatch(getProfileDetails(getDetails));
  }, []);

  useEffect(() => {
    fetchBodyFeedList(activeTab === 1 ? 3 : 7);
  }, [activeTab]);

  useEffect(() => {
    const searchTab = tabsParams.get('tab');
    if (searchTab !== null) {
      const tab = parseInt(searchTab, 10);
      if (
        !isInvalidNumber(tab) &&
        tab >= 0 &&
        tab < lab_Tracker_Measurements_Tab.length
      ) {
        setActiveTab(tab);
      }
    }
  }, [tabsParams]);

  const handleTabChange = (value: number) => {
    setActiveTab(value);
    router.push(`/trackers/measurements/?tab=${value}`);
  };

  const transformedTabs = _map(lab_Tracker_Measurements_Tab, (label) => ({
    label: t(label),
    icon: undefined,
  }));

  const tabPanel = () => {
    switch (activeTab) {
      case 1:
        return (
          <MeasurementAllForm
            Tabtype={3}
            bodyFeedList={bodyFeedListData}
            refreshList={() => fetchBodyFeedList(activeTab === 1 ? 3 : 7)}
            bodyFeedListLoading={bodyFeedListLoading}
          />
        );
      default:
        return (
          <MeasurementAllForm
            Tabtype={7}
            bodyFeedList={bodyFeedListData}
            refreshList={() => fetchBodyFeedList(activeTab === 1 ? 3 : 7)}
            bodyFeedListLoading={bodyFeedListLoading}
          />
        );
    }
  };

  return (
    <UserContainer pageTitle={'Measurements'} plugin={'Trackers'}>
      <CardStyled
        ModelTitle={`${t(
          `Trackers_${user?.org_id}`,
          matchedTitlesMap['Trackers'] || 'Trackers'
        )} - ${t(
          `Measurements_${user?.org_id}`,
          matchedTitlesMap['Measurements'] || 'Measurements'
        )}`}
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
              'MEASUREMENTS_TRACKER_INFO_TEXT',
              'Enter your age and weight, choose Jackson/Pollock 7 or 3, and add the required measurement values. View body fat charts for reference, see your calculated body fat results, and review all past entries in Activity History'
            )}
            .
          </Typography>
        </Stack>
        <Tabs
          list={transformedTabs}
          activeTab={activeTab}
          Justifycontent='center'
          fullBorderBottom='1px solid var(--input-border-color)'
          handleTabChange={handleTabChange}
          indicator
          minheight={0}
        />
        {tabPanel()}
      </CardStyled>
      <CardStyled mb='0'>
        <RecordTableData
          bodyFeedListData={bodyFeedListData}
          bodyFeedListLoading={bodyFeedListLoading}
          refreshList={() => fetchBodyFeedList(activeTab === 1 ? 3 : 7)}
          Tabtype={activeTab === 1 ? 3 : 7}
        />
      </CardStyled>
    </UserContainer>
  );
};

export default MeasurementsModule;
