'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import _size from 'lodash/size';
import _map from 'lodash/map';

// Common Components
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import DatePicker from '@/components/DatePicker';
import { Form, StatusSectionStyled } from '@/styles/common';
import SelectBox from '@/components/SelectBox';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import Meta from '@/utils/meta';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import { setDatePickerFormat } from '@common/helpers/date';
import { campaignReportResult } from '@/utils/breadcrumbList';
import { useServerToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActiveOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const CampaignReport = () => {
  const { getListQuery } = useApiQueries();

  useBreadcrumb('Campaign', campaignReportResult);
  const router = useRouter();
  const serverErrorToast = useServerToast();

  const dispatch = useDispatch();
  const { isLoading, activeOrganizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [campaignsList, setCampaignsList] = useState(EMPTY_ARRAY);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState({
    organization: NULL,
    campaign: NULL,
    activities: EMPTY_ARRAY,
    fromDate: moment().startOf('year'),
    toDate: moment().endOf('year'),
  });

  const resetMultipleSelectBoxValues = async () => {
    const stateSetters = [setCampaignsList, setActivitiesList];
    const formikFields = ['activities'];

    // Define specific fields that need to be set to null
    const fieldsToNull = ['campaign'];

    // Reset state values
    await Promise.all(_map(stateSetters, (setter) => setter(EMPTY_ARRAY)));

    // Reset Formik field values with different logic for specific fields
    await Promise.all(
      _map(formikFields, (field) =>
        formik.setFieldValue(
          field,
          fieldsToNull.includes(field) ? NULL : EMPTY_ARRAY
        )
      )
    );
  };

  const resetSingleSelectBoxValue = async (
    setter: React.Dispatch<any>,
    formikField: string
  ) => {
    await Promise.resolve(setter(EMPTY_ARRAY));
    await formik.setFieldValue(formikField, NULL);
  };

  const getCampaignsList = async (organization: any) => {
    setListingLoading('campaigns');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.campaignList?.list,
        {
          company_id: `${organization.id}`,
        }
      );
      if (response?.data?.success) {
        setCampaignsList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const getActivitiesList = async (campaigns: any, searchValue?: string) => {
    if (!searchValue) return;
    setListingLoading('activities');
    try {
      const response: any = await getListQuery(
        endpoints?.campaign?.activity?.list,
        {
          campaign_id: `${campaigns.id}`,
          search_str: searchValue,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setListingLoading(false);
      }
      setListingLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().required('Organization is required.'),
    campaign: Yup.object().required('Campaign is required.'),
    activities: Yup.array()
      .required('Activity is required.')
      .min(1, 'Please select at least one activity.'),
    fromDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-toDate',
        'From date is required.',
        function (value) {
          const { toDate } = this.parent;
          if (toDate) {
            return !!value;
          }
          return true;
        }
      ),
    toDate: Yup.date()
      .notRequired()
      .test(
        'is-required-if-fromDate',
        'To date is required.',
        function (value) {
          const { fromDate } = this.parent;
          if (fromDate) {
            return !!value;
          }
          return true;
        }
      ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      //
    },
  });

  return (
    <Box>
      <Meta title='Campaign' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Campaign Report</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Download'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                width={107}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() => router.push('/users/users-list')}
                width={87}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={activeOrganizationsList}
            formik={formik}
            name='organization'
            placeHolder='-Select Organization-'
            label='Organization'
            optionKey='company_name'
            onDropdownOpen={() =>
              dispatch(setActiveOrganizationsList(getListQuery))
            }
            onChange={resetMultipleSelectBoxValues}
            loading={isLoading === 'organizations'}
            marginBottom={15}
            required
          />
          <SelectBox
            list={campaignsList}
            formik={formik}
            name='campaign'
            placeHolder='-Select Campaign-'
            label='Campaign'
            optionKey='campaign_name'
            onDropdownOpen={() =>
              formik?.values?.organization &&
              getCampaignsList(formik?.values?.organization)
            }
            onChange={() =>
              resetSingleSelectBoxValue(setActivitiesList, 'activities')
            }
            loading={listingLoading === 'campaigns'}
            marginBottom={15}
            required
          />
          <SelectBox
            list={activitiesList}
            formik={formik}
            name='activities'
            placeHolder='Search for a activities...'
            label='Activities'
            optionKey='activity_name'
            relatedFields={['campaign']}
            inputOnChange={(value: string, relatedFields: any) =>
              relatedFields?.campaign &&
              getActivitiesList(relatedFields?.campaign, value)
            }
            loading={listingLoading === 'activities'}
            marginBottom={15}
            reFetchSearchList
            multiple
            required
          />
          <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='fromDate'
                label='From Date'
                maxDate={setDatePickerFormat(formik?.values?.toDate)}
                disableClearable
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <DatePicker
                formik={formik}
                name='toDate'
                label='To Date'
                minDate={setDatePickerFormat(formik?.values?.fromDate)}
                disableClearable
              />
            </Grid>
          </Grid>
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  CampaignReport,
  modulesAccess?.campaign?.campaignReport
);
