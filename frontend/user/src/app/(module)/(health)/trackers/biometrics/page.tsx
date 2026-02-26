'use client';
import Tabs from '@/components/Tabs';
import Grid from '@mui/material/Grid';
import _isempty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _forEach from 'lodash/forEach';
import _trim from 'lodash/trim';
import _sort from 'lodash/sortBy';
import _sortBy from 'lodash/sortBy';
import _includes from 'lodash/includes';
import { useState, useEffect, Fragment } from 'react';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams } from 'next/navigation';
import LegendAllTab from './legendAllTab';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { getDateFormat } from '@common/helpers/date';
import UserContainer from '@/components/Container/userContainer';
import { useTranslation } from '@/contexts/LangContext';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DateRangeInput from '@/components/DateRange/DateRangeInput';
import TrackerLayout from '../Components/TrackerLayout';
import BiometricsAllForm from './biometricsAllForm';
import BiomeAllTabsGraph from './allGraphs';
import LogTablesBiometrics from './logTablesAllTab';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import MobDateRangePicker from '@/components/DateRange/MobDateRangePicker';
import { NULL } from '@common/constants/defaults';

const Graph = ({ loading, data, activeTab }: any) => {
  const { t } = useTranslation();
  return loading ? (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      height='390px'
    >
      <CircularProgress size={50} color='inherit' />
    </Box>
  ) : data?.length > 0 ? (
    <BiomeAllTabsGraph
      TabsName={activeTab}
      tabId={activeTab}
      graphData={data}
      height={420}
    />
  ) : (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      height='390px'
    >
      <Typography color='var(--body-text-color)' textAlign='center'>
        {t('No data available')}
      </Typography>
    </Box>
  );
};

const BiometricsModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Trackers'],
    sub_menu: {
      Trackers: ['Biometrics'],
    },
  });
  const tabsParams = useSearchParams();
  const tab: any = tabsParams.get('tab');
  const router = useRouter();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [menuLoading, setMenuLoading] = useState(false);
  const { matchedTitlesMap, dataManagerList } = NavbarMenuFilter();
  const [activeTabName, setActiveTabName] = useState<string | any>('');
  const [nameValue, setNameValue] = useState<string | any>('');
  const [legend, setlegend] = useState('');
  const [submenuDetails, setSubmenuDetails] = useState<any>([]);
  const [selectedcollect_date, setSelectedcollect_date] = useState<any>({}); // Date filter
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [bioList, setBioList] = useState<any>([]);
  const initialValues = {
    weight: '',
    height: '',
    waist: '',
    hip: '',
    systolic: '',
    diastolic: '',
    ldl: '',
    hdl: '',
    triglycerides: '',
    fasting_blood_glucose: '',
    post_prandial_blood_glucose: '',
    hba1c: '',
  };

  const defaultSubmenus = (orgId: string) => [
    {
      label: 'Weight Log',
      name: `Weight Log_${orgId}`,
      key: 'weight',
      legend: 'BMI Legend',
      order: 1,
    },
    {
      label: 'Blood Pressure Log',
      name: `Blood Pressure Log_${orgId}`,
      key: 'blood_pressure',
      legend: 'Blood Pressure Legend',
      order: 2,
    },
    {
      label: 'Cholesterol Log',
      name: `Cholesterol Log_${orgId}`,
      key: 'cholesterol',
      legend: 'Cholesterol Legend',
      order: 3,
    },
    {
      label: 'Blood Glucose Log',
      name: `Blood Glucose Log_${orgId}`,
      key: 'blood_glucose',
      legend: 'Blood Glucose Legend',
      order: 4,
    },
  ];
  const lab_Tracker_Biometrics_Tab = [
    'Weight Log',
    'Blood Pressure Log',
    'Cholesterol Log',
    'Blood Glucose Log',
  ];

  const mapSubmenuKey = (name: string) => {
    switch (name) {
      case 'Weight Log':
        return 'weight';
      case 'Blood Pressure Log':
        return 'blood_pressure';
      case 'Cholesterol Log':
        return 'cholesterol';
      case 'Blood Glucose Log':
        return 'blood_glucose';
      default:
        return '';
    }
  };

  const mapSubmenuLegend = (name: string) => {
    switch (name) {
      case 'Weight Log':
        return 'BMI Legend';
      case 'Blood Pressure Log':
        return 'Blood Pressure Legend';
      case 'Cholesterol Log':
        return 'Cholesterol Legend';
      case 'Blood Glucose Log':
        return 'Blood Glucose Legend';
      default:
        return '';
    }
  };
  const buildSubmenuDetails = (): any[] => {
    if (_isempty(dataManagerList)) return [];

    const results: any[] = [];

    _forEach(dataManagerList, (menuItem) => {
      if (menuItem?.Mainmenuname !== 'Trackers') return;

      _forEach(menuItem?.Submenus, (submenu: any) => {
        if (submenu?.Submenuname !== 'Biometrics') return;

        if (submenu?.Submenus) {
          _forEach(submenu?.Submenus, (item: any) => {
            const name = _trim(item?.Submenuname);
            if (
              lab_Tracker_Biometrics_Tab.includes(name) &&
              item?.Submenuhideshow === '1'
            ) {
              results.push({
                label: item?.Submenucustomname || name,
                key: mapSubmenuKey(name),
                name: `${name}_${user?.org_id}`,
                legend: mapSubmenuLegend(name),
                order: parseInt(submenu?.SubmenuOrder, 10),
              });
            }
          });
        } else {
          results.push(...defaultSubmenus(user?.org_id));
        }
      });
    });

    return _sortBy(results, 'order');
  };
  useEffect(() => {
    setMenuLoading(true);
    const submenus = _isempty(dataManagerList)
      ? defaultSubmenus(user?.org_id)
      : buildSubmenuDetails();

    setSubmenuDetails(submenus);

    const selectedTab = _find(submenus, (s) => s?.key === tab) ?? submenus[0];

    if (selectedTab) {
      setActiveTab(selectedTab?.key);
      setActiveTabName(selectedTab?.label);
      setNameValue(selectedTab?.name);
      setlegend(selectedTab?.legend);
      if (!tab) {
        router.push(
          `/trackers/biometrics?tab=${selectedTab?.key}&start_date=${
            selectedcollect_date?.start_date || ''
          }&end_date=${selectedcollect_date?.end_date || ''}`
        );
      }
    }
    setMenuLoading(false);
  }, [dataManagerList, tabsParams]);
  useEffect(() => {
    const urlStartDate = tabsParams.get('start_date');
    const urlEndDate = tabsParams.get('end_date');

    if (urlStartDate && urlEndDate) {
      setSelectedcollect_date({
        start_date: urlStartDate,
        end_date: urlEndDate,
      });
      fetchBodyFeedList({ start_date: urlStartDate, end_date: urlEndDate });
    }
  }, [tabsParams]);

  const fetchBodyFeedList: any = async (collect_date: any) => {
    try {
      setLoading(true);
      const listDataResponse = await getListQuery('tracker/biometrics/list', {
        userId: user?.id,
        collect_date: collect_date,
      });
      if (listDataResponse?.data?.success === 1) {
        setLoading(false);
        setBioList(listDataResponse?.data?.data);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  const DateFilter = (value: any) => {
    const startDate = value?.startDate;
    const endDate = value?.endDate;
    setSelectedcollect_date({ start_date: startDate, end_date: endDate });
    fetchBodyFeedList({ start_date: startDate, end_date: endDate });
    router.push(
      `/trackers/biometrics?tab=${activeTab}&start_date=${startDate}&end_date=${endDate}`
    );
  };
  const handleTabChange = (key: any) => {
    setActiveTab(key);
    router.push(
      `/trackers/biometrics?tab=${key}&start_date=${
        selectedcollect_date?.start_date || ''
      }&end_date=${selectedcollect_date?.end_date || ''}`
    );
  };

  const transformedTabs = _map(submenuDetails, ({ name, label, key }) => ({
    label: t(name, label),
    value: key, // This should directly use the key from submenuDetails
    icon: undefined,
  }));

  const typeCondition = (
    type: string,
    data: any,
    activeTab: any,
    TabName: any
  ) => {
    return type === 'form' ? (
      <BiometricsAllForm
        TabsName={TabName}
        refreshList={() =>
          fetchBodyFeedList({
            start_date: selectedcollect_date?.start_date,
            end_date: selectedcollect_date?.end_date,
          })
        }
        otherData={bioList}
        data={bioList?.weight || []}
      />
    ) : type === 'graph' ? (
      <Graph loading={loading} data={data || []} activeTab={activeTab} />
    ) : (
      <LogTablesBiometrics
        tabId={activeTab}
        listData={data}
        refreshList={() =>
          fetchBodyFeedList({
            start_date: selectedcollect_date?.start_date,
            end_date: selectedcollect_date?.end_date,
          })
        }
        apiLoding={loading}
      />
    );
  };

  const tabPanel = (type: string) => {
    switch (activeTab) {
      case 'blood_pressure':
        return typeCondition(type, bioList?.blood_pressure || [], activeTab, 2);
      case 'cholesterol':
        return typeCondition(type, bioList?.cholesterol || [], activeTab, 3);
      case 'blood_glucose':
        return typeCondition(type, bioList?.blood_glucose || [], activeTab, 4);
      case 'weight':
        return typeCondition(type, bioList?.weight || [], activeTab, 1);
    }
  };

  return (
    <UserContainer pageTitle={'Biometrics'} plugin={'Trackers'}>
      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {t(
                `Trackers_${user?.org_id}`,
                matchedTitlesMap['Trackers'] || 'Trackers'
              )}{' '}
              -{' '}
              {t(
                `Biometrics_${user?.org_id}`,
                matchedTitlesMap['Biometrics'] || 'Biometrics'
              )}{' '}
              -{' '}
              {!_isempty(submenuDetails)
                ? t(nameValue, t(activeTabName, activeTabName))
                : ''}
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
                <MobDateRangePicker
                  title={t('Select Date')} //https://linear.app/zomo-health/issue/ZOMO-135/3-text-change
                  end6daylimit={false}
                  bothSelectedDates={(value: any) => DateFilter(value)}
                  currentDates={{
                    startDate: selectedcollect_date?.start_date,
                    endDate: selectedcollect_date?.end_date,
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
        }
      >
        {menuLoading ? (
          <ZomoLoadingScreen />
        ) : _isempty(submenuDetails) ? (
          <Grid container spacing={3} mt={3} columns={{ xs: 4, sm: 8, md: 12 }}>
            <Grid size={{ xs: 12 }} textAlign={'center'} mt={10}>
              <NoDataFoundSvg line1='No Tab' line2='Available' />
            </Grid>
          </Grid>
        ) : (
          <Fragment>
            <TrackerLayout
              infoText={
                activeTab === 'weight'
                  ? t(
                      'TRACKER_BIOMETRICS_WEIGHT_LOG_INFO_TEXT',
                      'Enter your current weight, height, and date to log your data. View your BMI trend in the graph, review past entries in Activity History, and check your BMI risk level using the legend below'
                    )
                  : activeTab === 'blood_pressure'
                  ? t(
                      'TRACKER_BIOMETRICS_BLOOD_PRESSURE_LOG_INFO_TEXT',
                      'Log your systolic and diastolic readings to track your blood pressure. View trends in the graph, review past entries in Activity History, and check your risk level using the legend below'
                    )
                  : activeTab === 'cholesterol'
                  ? t(
                      'TRACKER_BIOMETRICS_CHOLESTEROL_LOG_INFO_TEXT',
                      'Enter your Total, LDL, HDL, and Triglyceride values to log your cholesterol levels. View trends in the graph, review past entries in Activity History, and check your risk level using the legend below'
                    )
                  : activeTab === 'blood_glucose'
                  ? t(
                      'TRACKER_BIOMETRICS_BLOOD_GLUCOSE_LOG_INFO_TEXT',
                      'Select Fasting or Random, enter time and glucose level, and log your reading. View trends in the graph, review past entries in Activity History, and check your risk level using the legend below'
                    )
                  : NULL
              }
              pageTabs={
                <Tabs
                  list={transformedTabs}
                  activeTab={activeTab}
                  Justifycontent='center'
                  handleTabChange={handleTabChange} // Avoid redundancy
                  fullBorderBottom='1px solid var(--input-border-color)'
                  indicator
                  mt={'0'}
                  minheight={0}
                />
              }
              addForm={tabPanel('form')}
              logGraph={tabPanel('graph')}
              IncardTitle={
                activeTab === 'weight'
                  ? 'BMI'
                  : activeTab === 'blood_pressure'
                  ? 'Blood Pressure'
                  : activeTab === 'cholesterol'
                  ? 'Cholesterol'
                  : activeTab === 'blood_glucose'
                  ? 'Blood Glucose'
                  : ''
              }
              logTable={tabPanel('log-table')}
              logTitle={t('Activity History')}
            />
            <Typography variant='h3' fontWeight={500} mt={3}>
              {t(legend)}
            </Typography>
            <LegendAllTab TabName={activeTab} />
          </Fragment>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default BiometricsModule;
