// Libraries
import React, { useEffect } from 'react';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import OrganizationInformation from './components/OrganizationInformation';
import PageContainer from '@/components/Container/pageContainer';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { useServerToast } from '@/utils/serverError';

// Redux
import { RootState, useDispatch, useSelector } from '@/redux/store';
import {
  getOrganizationInformation,
  getOrganizationMeta,
  getOrganizationSettings,
} from '@/redux/actions/oragnizationActions/organization';

// API
import { useApiQueries } from '@/api';

const EditOrganization = ({
  moduleTitle,
  pageTitle,
  cancelRedirectionPath,
}: any) => {
  const { getOneQuery } = useApiQueries();

  const { user } = useAuth();
  const dispatch = useDispatch();
  const errorToast = useServerToast();

  const {
    orgDataLoading,
    orgSettingsLoading,
    orgMetaLoading,
    orgDataError,
    orgSettingsError,
    orgMetaError,
    orgData,
    orgSettings,
    orgMeta,
  } = useSelector((state: RootState) => state.organization);

  useEffect(() => {
    if (orgDataError || orgSettingsError || orgMetaError) {
      errorToast(orgDataError || orgSettingsError || orgMetaError);
    }
  }, [orgDataError, orgSettingsError, orgMetaError]);

  useEffect(() => {
    if (_isEmpty(orgData))
      dispatch(
        getOrganizationInformation(getOneQuery, { code: user?.membership_code })
      );
  }, [orgData]);

  useEffect(() => {
    if (_isEmpty(orgSettings))
      dispatch(getOrganizationSettings(getOneQuery, { org_id: user?.org_id }));
  }, [orgSettings]);

  useEffect(() => {
    if (_isEmpty(orgMeta))
      dispatch(getOrganizationMeta(getOneQuery, { org_id: user?.org_id }));
  }, [orgMeta]);

  return (
    <PageContainer
      moduleTitle={moduleTitle}
      pageTitle={pageTitle}
      loading={orgDataLoading || orgSettingsLoading || orgMetaLoading}
    >
      <OrganizationInformation cancelRedirectionPath={cancelRedirectionPath} />
    </PageContainer>
  );
};

export default EditOrganization;
