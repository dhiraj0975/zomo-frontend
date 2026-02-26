// Libraries
import { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Box from '@mui/material/Box';

// Common Components
import Tabs from '@/components/Tabs';
import LoadingScreen from '@/components/Loader';
import TaskList from './TaskList';
import NoteList from './NoteList';

// Utils
import { handleTabChange } from '@common/helpers/defaults';
import { NULL } from '@common/constants/defaults';
import { USERS_COMMENTS_TYPE } from '@common/constants/organization';
import { useErrorToast } from '@/utils/serverError';

const Comments = ({ organizationId, userId }: any) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const errorToast = useErrorToast('error');

  const tab: any = searchParams.get('tab');
  const currentTab = tab === NULL ? 0 : parseInt(tab);

  const isOrgSpecificUsers = pathname.includes('/organizations/');
  const redirectionPath = isOrgSpecificUsers
    ? `/administration/organizations/${organizationId}/users/${userId}/comments`
    : `/administration/users/${organizationId}/view/${userId}/comments`;

  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(currentTab);

  useEffect(() => {
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
  }, []);

  useEffect(() => {
    if (currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  const TabPanel: any = (() => {
    switch (activeTab) {
      case 1:
        return (
          <NoteList
            organizationId={organizationId}
            userId={userId}
            redirectionPath={redirectionPath}
            activeTab={activeTab}
          />
        );
      default:
        return (
          <TaskList
            organizationId={organizationId}
            userId={userId}
            redirectionPath={redirectionPath}
            activeTab={activeTab}
          />
        );
    }
  })();

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Tabs
        list={USERS_COMMENTS_TYPE}
        activeTab={activeTab}
        handleTabChange={(value: number) =>
          router.push(
            handleTabChange(
              organizationId
                ? `/administration/organizations/${organizationId}/users/${userId}/comments`
                : `/administration/users/${userId}/comments`,
              value
            )
          )
        }
        marginBottom={30}
      />
      {TabPanel}
    </Box>
  );
};

export default Comments;
