'use client';

// Libraries
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// MUI
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';

// Common Components
import PageContainer from '@/components/Container/pageContainer';
import Tabs from '@/components/Tabs';
import IncentiveSummary from '@/components/IncentiveSummary';
import AddUpdateUserForm from './AddUpdateForm';
import { getSingleUser } from '@/redux/actions/oragnizationActions/users';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';

const UserDetails = ({
  organizationId,
  editId,
  pagePath,
  isReadOnly = false,
}: any) => {
  const [activeTab, setActiveTab] = useState(0);
  const { user } = useAuth();
  const router = useRouter();
  const { getOneQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const pageTab: any = searchParams.get('pageTab');
  const partiSummPageTab: any = searchParams.get('tab');
  const period: any = searchParams.get('period');
  const [userData, setuserData] = useState<any>({});
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);

  const getOneUserDetails = async () => {
    setLoading(true);
    const res = await getSingleUser(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setuserData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    getOneUserDetails();
  }, [editId]);

  const handleTabsChange = (newValue: number) => {
    setActiveTab(newValue);
    if (period && partiSummPageTab) {
      router.push(
        `${pagePath}?pageTab=${newValue}&tab=0${
          period ? `&period=${period}` : ''
        }`
      );
      return;
    }
    router.push(`${pagePath}?pageTab=${newValue}`);
  };

  useEffect(() => {
    setActiveTab(pageTab == 1 ? 1 : 0);
  }, [pageTab]);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <IncentiveSummary
            org_id={organizationId}
            user_id={editId}
            from={'org'}
            pagePath={pagePath}
          />
        );
      default:
        return (
          <AddUpdateUserForm
            organizationId={organizationId}
            editId={editId}
            isReadOnly={isReadOnly}
          />
        );
    }
  })();

  return (
    <PageContainer
      moduleTitle={'Users'}
      pageTitle={
        activeTab === 0 ? 'Profile Information' : 'Participation Summary'
      }
    >
      {loading ? (
        <Box display='flex' justifyContent='left' gap={2} mb={2}>
          <Skeleton
            variant='rectangular'
            width={120}
            height={40}
            sx={{ borderRadius: 2 }}
          />
          <Skeleton
            variant='rectangular'
            width={180}
            height={40}
            sx={{ borderRadius: 2 }}
          />
        </Box>
      ) : (
        <Tabs
          list={[
            { label: 'Profile' },
            ...(userData?.role_id === 2 || userData?.role_id === 16
              ? [{ label: 'Participation Summary' }]
              : []),
          ]}
          activeTab={activeTab}
          handleTabChange={handleTabsChange}
          Justifycontent='center'
          indicator={true}
          fullBorderBottom='1px solid #959CA9'
          mb='0'
          mt='0'
        />
      )}

      {TabPanel}
    </PageContainer>
  );
};

export default UserDetails;
