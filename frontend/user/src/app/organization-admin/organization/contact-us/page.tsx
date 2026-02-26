'use client';

import Box from '@mui/material/Box';
import { useEffect } from 'react';
import ContactUsForm from './components/ContactUsForm';
import useAuth from '@/contexts/useAuth';
import { RootState, useDispatch, useSelector } from '@/redux/store';
import { getContactSupportData } from '@/redux/actions/oragnizationActions/organization';
import { useServerToast } from '@/utils/serverError';
import PageContainer from '@/components/Container/pageContainer';
import useLangTranslation from '@/contexts/useLangTranslation';
import _isEmpty from 'lodash/isEmpty';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ContactUs = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'ContactUs'],
    },
  });
  const { user } = useAuth();
  const dispatch = useDispatch();
  const { orgSupportsError, orgSupports } = useSelector(
    (state: RootState) => state.organization
  );
  const serverErrorToast = useServerToast();

  useEffect(() => {
    if (user.org_id) {
      _isEmpty(orgSupports) &&
        dispatch(getContactSupportData(getListQuery, { org_id: user.org_id }));
    }
  }, [user]);

  useEffect(() => {
    if (orgSupportsError) {
      serverErrorToast(orgSupportsError);
    }
  }, [orgSupportsError]);

  return (
    <PageContainer
      moduleTitle='Organization'
      pageTitle='Organization Support Contacts'
    >
      <Box display={'flex'} flexDirection={'column'} gap={'32px'}>
        <ContactUsForm />
      </Box>
    </PageContainer>
  );
};

export default WithRole(ContactUs, modulesAccess.organization);
