'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import LocationTable from './LocationTable';
import DepartmentTable from './DepartmentTable';
import StateTable from './StateTable';
import CityTable from './CityTable';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';

// Utils
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

// Redux
import { getAssignedBrokerList } from '@/redux/actions/brokerActions/firmManagement';
import { setAssignedBrokerModules } from '@/redux/slices/brokerSlices/firmManagementSlice';
import { useDispatch, useSelector } from '@/redux/store';

// API
import { useApiQueries } from '@/api';

// Icons
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { BackSvg } from '@/images/module';
import useAuth from '@/contexts/useAuth';

const BrokerAssignedTab = () => {
  const { getListQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const [activeTab, setActiveTab] = useState<any>();
  const [TabList, setTabList] = useState([
    { label: 'Locations', value: '2' },
    { label: 'Departments', value: '3' },
    { label: 'State', value: '4' },
    { label: 'City', value: '5' },
  ]);
  const dispatch = useDispatch();
  const { assignedChampionModules } = useSelector(
    (state) => state.firmManagement
  );

  const tab = searchParams.get('tab');

  const params = useParams<{
    organizationId: string;
    brokerId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const brokerId = params?.brokerId ? parseInt(params?.brokerId) : NULL;

  const refresh = async () => {
    setLoading(true);
    const res = await getAssignedBrokerList(getListQuery, {
      org_id: organizationId,
      user_id: brokerId,
      type: 'champion',
      assign_org: user.assign_org,
    });
    if (res?.success === 1) {
      dispatch(
        setAssignedBrokerModules({
          details: res?.data?.[0] || NULL,
          bkrId: brokerId,
          assign_org: user.assign_org,
        })
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (tab) {
      setActiveTab(tab);
    }
  }, [tab]);

  useEffect(() => {
    if (brokerId && assignedChampionModules?.bkrId !== brokerId) refresh();
  }, []);

  useEffect(() => {
    if (!_isEmpty(assignedChampionModules?.details)) {
      const tabs = [
        ...(assignedChampionModules?.details?.is_location === 1 ||
        assignedChampionModules?.details?.is_global === 1
          ? [{ label: 'Locations', value: '2' }]
          : []),
        ...(assignedChampionModules?.details?.is_department === 1 ||
        assignedChampionModules?.details?.is_global === 1
          ? [{ label: 'Departments', value: '3' }]
          : []),
        ...(assignedChampionModules?.details?.is_state === 1 ||
        assignedChampionModules?.details?.is_global === 1
          ? [{ label: 'State', value: '4' }]
          : []),
        ...(assignedChampionModules?.details?.is_city === 1 ||
        assignedChampionModules?.details?.is_global === 1
          ? [{ label: 'City', value: '5' }]
          : []),
      ];

      if (!_isEmpty(tabs)) {
        setTabList(tabs);
        !tab && setActiveTab(tabs?.[0]?.value);
      }
    }
  }, [assignedChampionModules?.details]);

  const renderTabs = () => {
    switch (activeTab) {
      case '2':
        return <LocationTable brokerId={brokerId} />;
      case '3':
        return <DepartmentTable brokerId={brokerId} />;
      case '4':
        return <StateTable brokerId={brokerId} />;
      case '5':
      default:
        return <CityTable brokerId={brokerId} />;
    }
  };

  return (
    <PageContainer
      moduleTitle='View Assigned Brokers'
      pageTitle={''}
      startIcon={
        <IconButtonStyled
          onClick={() =>
            router.push(
              `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${organizationId}/brokers`
            )
          }
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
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
      ) : _isEmpty(assignedChampionModules?.details) ? (
        <Stack justifyContent={'center'} alignItems={'center'}>
          <NoDataFoundSvg line1='No Assigned user' line2='Found' />
        </Stack>
      ) : (
        !_isEmpty(assignedChampionModules?.details) &&
        activeTab && (
          <Fragment>
            <Tabs
              list={TabList}
              activeTab={activeTab}
              handleTabChange={(newValue) => {
                router.push(
                  `${BROKER_ADMIN_ROUTE.CLIENT_LIST}/${organizationId}/brokers/${brokerId}?tab=${newValue}`
                );
                setActiveTab(newValue);
              }}
              Justifycontent='center'
              indicator={true}
              fullBorderBottom='1px solid #959CA9'
              mb='0'
              mt='0'
            />
            {renderTabs()}
          </Fragment>
        )
      )}
    </PageContainer>
  );
};

export default WithRole(
  BrokerAssignedTab,
  brokerAdminModulesAccess.firmManagement.clientList.brokers.list
);
