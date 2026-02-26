import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { getAssignedChampionList } from '@/redux/actions/oragnizationActions/users';
import { setAssignedChampionModules } from '@/redux/slices/organizationSlices/championRoleSlice';
import { useDispatch, useSelector } from '@/redux/store';
import { NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { Fragment, useEffect, useState } from 'react';
import _isEmpty from 'lodash/isEmpty';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Tabs from '../Tabs';
import LocationTable from './LocationTable';
import DepartmentTable from './DepartmentTable';
import StateTable from './StateTable';
import CityTable from './CityTable';
import OrganizationTable from './OrganizationTable';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

const ChampionAssignedTab = ({ route }: { route: string }) => {
  const { user } = useAuth();
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const params = useSearchParams();
  const { champion_id } = useParams<any>();
  const tab = params.get('tab');

  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [activeTab, setActiveTab] = useState<any>();
  const [TabList, setTabList] = useState([
    { label: 'Organization', value: '1' },
    { label: 'Locations', value: '2' },
    { label: 'Departments', value: '3' },
    { label: 'State', value: '4' },
    { label: 'City', value: '5' },
  ]);
  const dispatch = useDispatch();
  const { assignedChampionModules } = useSelector(
    (state) => state.championRole
  );

  useEffect(() => {
    if (tab) {
      setActiveTab(tab);
    }
  }, [tab]);

  const refresh = async () => {
    setLoading(true);
    const res = await getAssignedChampionList(getListQuery, {
      org_id: user?.org_id,
      user_id: parseInt(champion_id) || user?.id,
      type: 'champion',
    });
    if (res?.success === 1) {
      dispatch(setAssignedChampionModules(res?.data?.[0] || NULL));
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (champion_id) {
      refresh();
      return;
    }
    if (_isEmpty(assignedChampionModules)) refresh();
  }, []);

  useEffect(() => {
    if (!_isEmpty(assignedChampionModules)) {
      const tabs = [
        ...(assignedChampionModules?.is_global === 1
          ? [{ label: 'Organization', value: '1' }]
          : []),
        ...(assignedChampionModules?.is_location === 1 ||
        assignedChampionModules?.is_global === 1
          ? [{ label: 'Locations', value: '2' }]
          : []),
        ...(assignedChampionModules?.is_department === 1 ||
        assignedChampionModules?.is_global === 1
          ? [{ label: 'Departments', value: '3' }]
          : []),
        ...(assignedChampionModules?.is_state === 1 ||
        assignedChampionModules?.is_global === 1
          ? [{ label: 'State', value: '4' }]
          : []),
        ...(assignedChampionModules?.is_city === 1 ||
        assignedChampionModules?.is_global === 1
          ? [{ label: 'City', value: '5' }]
          : []),
      ];

      if (!_isEmpty(tabs)) {
        setTabList(tabs);
        !tab && setActiveTab(tabs?.[0]?.value);
      }
    }
  }, [assignedChampionModules]);

  const renderTabs = () => {
    switch (activeTab) {
      case '1':
        return <OrganizationTable route={route} />;
      case '2':
        return <LocationTable route={route} />;
      case '3':
        return <DepartmentTable route={route} />;
      case '4':
        return <StateTable route={route} />;
      case '5':
        return <CityTable route={route} />;
      default:
        return <Fragment></Fragment>;
    }
  };

  return (
    <Fragment>
      {loading ? (
        <Fragment>
          <Skeleton variant='rounded' width='100%' height={40} />
          <Stack direction={{ xs: 'column', sm: 'row' }} gap={2}>
            <Skeleton variant='rounded' width={200} height={40} />
            <Skeleton variant='rounded' width={65} height={40} />
            <Skeleton variant='rounded' width={65} height={40} />
          </Stack>
          <Skeleton variant='rounded' width='100%' height={500} />
        </Fragment>
      ) : _isEmpty(assignedChampionModules) ? (
        <Stack justifyContent={'center'} alignItems={'center'}>
          <NoDataFoundSvg line1='No Assigned user' line2='Found' />
        </Stack>
      ) : (
        !_isEmpty(assignedChampionModules) &&
        activeTab && (
          <Fragment>
            <Tabs
              list={TabList}
              activeTab={activeTab}
              handleTabChange={(newValue) => {
                router.push(`${route}?tab=${newValue}`);
                setActiveTab(newValue);
              }}
              Justifycontent='center'
              indicator={true}
              fullBorderBottom={'1px solid #959CA9'}
              mb={'0'}
              mt={'0'}
            />
            {renderTabs()}
          </Fragment>
        )
      )}
    </Fragment>
  );
};

export default ChampionAssignedTab;
