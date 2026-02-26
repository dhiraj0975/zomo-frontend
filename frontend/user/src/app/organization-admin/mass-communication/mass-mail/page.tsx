'use client';

import PageContainer from '@/components/Container/pageContainer';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useState, useEffect } from 'react';
import * as Yup from 'yup';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _reduce from 'lodash/reduce';
import SelectBox from '@/components/SelectBox';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';
import Grid from '@mui/material/Grid';
import WithRole from '@/utils/withRole';
import { modulesAccess } from '@/utils/allowRoles';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Redux
import { useDispatch } from '@/redux/store';
import {
  getDepartmentsList,
  getLocationsList,
} from '@/redux/actions/oragnizationActions/organization';
import { getCampaignsList } from '@/redux/actions/oragnizationActions/incentive';
import { eventAndCategoryList } from '@/redux/actions/oragnizationActions/Events';
import {
  getDefaultTemplate,
  createAndUpdateMassMail,
} from '@/redux/actions/oragnizationActions/massMailRequests';
import { setMassMailRequestsListRefetch } from '@/redux/slices/organizationSlices/massMailRequestsSlice';

// Contexts
import useAuth from '@/contexts/useAuth';

// APIs
import { useApiQueries } from '@/api';
import useLangTranslation from '@/contexts/useLangTranslation';

const MassMail = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'MassCommunication'],
    },
  });
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState<string | boolean>(false);
  const [campaigns, setCampaigns] = useState(EMPTY_ARRAY);
  const [events, setEvents] = useState(EMPTY_ARRAY);
  const [departments, setDepartments] = useState(EMPTY_ARRAY);
  const [locations, setLocations] = useState(EMPTY_ARRAY);
  const [states, setStates] = useState(EMPTY_ARRAY);
  const [cities, setCities] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    campaign_id: NULL,
    event_id: NULL,
    department: EMPTY_ARRAY,
    location: EMPTY_ARRAY,
    state: EMPTY_ARRAY,
    city: EMPTY_ARRAY,
    subject: EMPTY_STRING,
    message: EMPTY_STRING,
    email: EMPTY_STRING,
  });

  const getTemplateTexts = async () => {
    const response = await getDefaultTemplate(addUpdateQuery);
    if (response?.success === 1) {
      formik.setFieldValue(
        'message',
        response?.data?.mail_default || EMPTY_STRING
      );
    } else {
      serverErrorToast(response);
    }
  };

  useEffect(() => {
    getTemplateTexts();
  }, []);

  const validationSchema = Yup.object().shape({
    subject: Yup.string().required('Subject is Required'),
    message: Yup.string().required('Message is Required'),
    // email: Yup.string().email('Invalid Email').required('Email is Required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      handleSendMail(values);
    },
  });

  const getCampaigns = async () => {
    setListingLoading('campaignsLoading');
    const res = await getCampaignsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setCampaigns(res?.data);
    } else {
      serverErrorToast(res);
    }
    setListingLoading(false);
  };

  const getEvents = async () => {
    setListingLoading('eventsLoading');
    const res = await eventAndCategoryList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setEvents(res?.data);
    } else {
      serverErrorToast(res);
    }
    setListingLoading(false);
  };

  const getDepartments = async () => {
    setListingLoading('departmentsLoading');
    const res = await getDepartmentsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setDepartments(res?.data);
    } else {
      serverErrorToast(res);
    }
    setListingLoading(false);
  };

  const getLocations = async () => {
    if (!_isEmpty(locations)) return;
    setListingLoading('locationsLoading');
    const res = await getLocationsList(getListQuery, {
      company_id: user.org_id,
      status: 1,
      order_by: 'id',
      order: 'ASC',
      type: 'report',
      membership_code: user.membership_code,
    });
    if (res?.success === 1) {
      const stateMap: any = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          const state = item.StateFullName?.trim?.();
          if (state) {
            if (!acc[item.StateFullName]) {
              acc[item.StateFullName] = {
                id: item.id,
                state: item.state,
                stateName: item.StateFullName,
              };
            }
          }
          return acc;
        }, {})
      );
      const cityMap: any = Object.values(
        res?.data?.reduce((acc: any, item: any) => {
          const city = item.city?.trim?.();
          if (city) {
            if (!acc[city]) {
              acc[city] = { id: item.id, city };
            }
          }
          return acc;
        }, {})
      );
      setStates(stateMap);
      setCities(cityMap);
      setLocations(res?.data);
    } else {
      serverErrorToast(res);
    }
    setListingLoading(false);
  };

  const handleSendMail = async (values: any) => {
    setLoading(true);
    const departmentMap = _reduce(
      values.department,
      (acc: any, { id, dept_name }) => {
        acc[id] = dept_name;
        return acc;
      },
      {}
    );
    const locationMap = _reduce(
      values.location,
      (acc: any, { id, location_name }) => {
        acc[id] = location_name;
        return acc;
      },
      {}
    );
    const payload = {
      campaign_id: values.campaign_id?.id,
      event_id: values.event_id?.id,
      department: departmentMap,
      location: locationMap,
      state: _map(values.state, 'stateName').join(', '),
      city: _map(values.city, 'city').join(', '),
      subject: values.subject,
      message: values.message,
      email: values.notify_email,
    };
    setLoading(true);
    const response = await createAndUpdateMassMail(addUpdateQuery, payload);
    if (response?.success === 1) {
      successToast(response?.message);
      dispatch(setMassMailRequestsListRefetch(true));
      router.push(ORG_ROUTE.MASS_MAIL_REQUESTS);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <PageContainer moduleTitle='Mass Communication' pageTitle='Send Mail'>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={campaigns}
              loading={listingLoading === 'campaignsLoading'}
              formik={formik}
              name='campaign_id'
              value={formik?.values?.campaign_id}
              label='Select Campaign'
              onDropdownOpen={getCampaigns}
              optionKey='campaign_name'
              mb={'0'}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={events}
              formik={formik}
              name='event_id'
              value={formik?.values?.event_id}
              onDropdownOpen={getEvents}
              loading={listingLoading === 'eventsLoading'}
              label='Events'
              optionKey='event_name'
              mb={'0'}
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={departments}
              loading={listingLoading === 'departmentsLoading'}
              formik={formik}
              name='department'
              value={formik?.values?.department}
              label='Department'
              onDropdownOpen={getDepartments}
              optionKey='dept_name'
              mb={'0'}
              multiple
              filterSelectedOptions
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={locations}
              loading={listingLoading === 'locationsLoading'}
              formik={formik}
              name='location'
              value={formik?.values?.location}
              onDropdownOpen={getLocations}
              label='Location'
              optionKey='location_name'
              mb={'0'}
              multiple
              filterSelectedOptions
            />
          </Grid>
        </Grid>
        <Grid container rowSpacing={'16px'} columnSpacing={'24px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={states}
              formik={formik}
              name='state'
              value={formik?.values?.state}
              label='Work State'
              optionKey='stateName'
              loading={listingLoading === 'locationsLoading'}
              mb={'0'}
              multiple
              filterSelectedOptions
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <SelectBox
              list={cities}
              formik={formik}
              name='city'
              value={formik?.values?.city}
              label='Work_City'
              optionKey='city'
              loading={listingLoading === 'locationsLoading'}
              mb={'0'}
              multiple
              filterSelectedOptions
            />
          </Grid>
        </Grid>
        <Input formik={formik} name='subject' label='Subject' required />
        <Stack gap={'8px'}>
          <Typography fontWeight={500}>
            {t('Mail Body')}
            <Typography
              component='span'
              variant='caption'
              color='var(--placeholder-text-color)'
              ml={'14px'}
            >
              Dynamic Text: [First Name] [Campaign Name] [Event Name]
            </Typography>
          </Typography>
          <TextFormatter
            formik={formik}
            name='message'
            value={formik?.values?.message}
            height={'500px'}
            required
          />
        </Stack>
        <Input
          formik={formik}
          name='email'
          label='Notification Email'
          // required
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(ORG_ROUTE.MASS_MAIL_REQUESTS);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(MassMail, modulesAccess.massCommunication);
