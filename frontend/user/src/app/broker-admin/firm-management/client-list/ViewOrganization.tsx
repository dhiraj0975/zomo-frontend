// Libraries
import React, { useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';

// Common Components
import Button from '@/components/Button';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import HTMLTEXT from '@/components/HTMLText';
import ModalStyled from '@/components/Modal';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Utils
import { EMPTY_FIELD, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// Redux
import {
  getOrganizationDetails,
  getCompanySettingsDetails,
  getCompanyMetaDetails,
} from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

const ViewOrganization = ({ openModal, toggle, recordId }: any) => {
  const { getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const { user } = useAuth();

  const [organizationDetails, setOrganizationDetails] =
    useState<any>(EMPTY_ARRAY);
  const [currentOrgId, setCurrentOrgId] = useState<string | null>(NULL);

  useEffect(() => {
    if (openModal && currentOrgId !== recordId?.org_id) {
      setDefaultValues();
      setCurrentOrgId(recordId?.org_id);
    }
  }, [openModal]);

  const setDefaultValues = async () => {
    setLoading(true);
    const organizationResponse = await getOrganizationDetails(getOneQuery, {
      id: recordId?.org_id,
      assign_org: user.assign_org,
    });
    const settingsResponse = await getCompanySettingsDetails(
      getOneQuery,
      recordId
    );
    const metaResponse = await getCompanyMetaDetails(getOneQuery, recordId);
    if (organizationResponse?.success === 1) {
      setOrganizationDetails([
        {
          title: 'Organization Name:',
          value: organizationResponse?.data?.company_name,
        },
        {
          title: 'Employee Welcome Email:',
          value: (
            <HTMLTEXT
              text={metaResponse?.data?.custom_text || EMPTY_FIELD}
              sx={{
                fontSize: '1rem',
              }}
            />
          ),
        },
        {
          title: 'Organization ID:',
          value: organizationResponse?.data?.code,
        },
        {
          title: 'Phone Number:',
          value: organizationResponse?.data?.phone || EMPTY_FIELD,
        },
        {
          title: 'Website:',
          value: organizationDetails.website || EMPTY_FIELD,
        },
        {
          title: 'Street Address:',
          value: organizationResponse?.data?.street_address || EMPTY_FIELD,
        },
        {
          title: 'Country:',
          value: organizationResponse?.data?.country,
        },
        {
          title: 'State / Province:',
          value: organizationResponse?.data?.statecode,
        },
        {
          title: 'City:',
          value: organizationResponse?.data?.city,
        },
        {
          title: 'ZIP / Postal Code:',
          value: organizationResponse?.data?.zip,
        },
        {
          title: 'Wellness Program Name:',
          value: settingsResponse?.data?.wellnessprog_name || EMPTY_FIELD,
        },
        {
          title: 'Employee ID Display:',
          value:
            settingsResponse?.data?.employee_id === 1 ? 'Show' : 'Do Not Show',
        },
        {
          title: 'Employee ID Required:',
          value:
            settingsResponse?.data?.is_reqd_empid === 1
              ? 'Required'
              : 'Not Required',
        },
      ]);
    } else {
      serverErrorToast(organizationResponse);
    }
    setLoading(false);
  };

  return (
    <ModalStyled
      open={openModal}
      width={800}
      onClose={toggle}
      title='Organization Name'
    >
      {loading ? (
        <ZomoLoadingScreen />
      ) : (
        _map(organizationDetails, (item, index) => (
          <Stack flexDirection='row' gap={1} mt={2} key={index}>
            <Typography
              color={'var(--placeholder-text-color)'}
              minWidth={{ xs: '125px', sm: '190px' }}
            >
              {t(item?.title)}
            </Typography>
            {typeof item?.value !== 'string' ? (
              item?.value
            ) : (
              <Typography variant='body1'>{item?.value}</Typography>
            )}
          </Stack>
        ))
      )}
      <Button
        className='outline-primary'
        text='Close'
        mt={24}
        onClick={toggle}
      />
    </ModalStyled>
  );
};

export default ViewOrganization;
