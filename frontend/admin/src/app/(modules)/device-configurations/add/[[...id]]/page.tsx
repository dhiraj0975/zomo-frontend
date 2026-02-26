'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { configurationAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { addHttpURL, getUpdatedFields } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState, dispatch } from '@/redux/store';
import { setDeiceConfigurationsListRefetch } from '@/redux/slices/deviceConfigurationsSlice';

// API
import { useApiQueries } from '@/api';

const deviceProviderList = [
  { id: 1, name: 'Garmin' },
  { id: 3, name: 'Jawbone' },
  { id: 4, name: 'Withings' },
  { id: 5, name: 'Google Fit' },
  { id: 6, name: 'Misfit' },
];

const AddDeviceConfiguration = () => {
  const params = useParams<{ id: string[] }>();
  const deviceConfigurationId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Device Configurations',
    configurationAdd(
      deviceConfigurationId ? 'Edit Configurations' : 'Add Configurations'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    deviceProvider: NULL,
    consumerKey: EMPTY_STRING,
    consumerSecret: EMPTY_STRING,
    callBackUrl: EMPTY_STRING,
    endPointUrl: EMPTY_STRING,
    returnPageUrl: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/device-configuration/configurations/get-one',
        {
          id: deviceConfigurationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          deviceProvider:
            _find(deviceProviderList, {
              id: response?.data?.data?.device_id,
            }) || NULL,
          consumerKey: response?.data?.data?.consumer_key || EMPTY_STRING,
          consumerSecret: response?.data?.data?.consumer_secret || EMPTY_STRING,
          callBackUrl: response?.data?.data?.callback_url || EMPTY_STRING,
          endPointUrl: response?.data?.data?.endpoint_url || EMPTY_STRING,
          returnPageUrl: response?.data?.data?.returnpage_url || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (deviceConfigurationId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    deviceProvider: Yup.object().required('Device provider is required.'),
    consumerKey: Yup.string().required('Title is required.'),
    consumerSecret: Yup.string().required('Consumer secret is required.'),
    callBackUrl: Yup.string().required('Call back url is required.'),
    endPointUrl: Yup.string().required('End point url is required.'),
    returnPageUrl: Yup.string().required('Return page url is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: deviceConfigurationId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          deviceConfigurationId
            ? '/device-configuration/configurations/update'
            : '/device-configuration/configurations/create',
          {
            id: deviceConfigurationId ? deviceConfigurationId : UNDEFINED,
            device_id: updatedFields?.deviceProvider?.id,
            consumer_key: updatedFields?.consumerKey,
            consumer_secret: updatedFields?.consumerSecret,
            callback_url: updatedFields?.callBackUrl,
            endpoint_url: updatedFields?.endPointUrl,
            returnpage_url: updatedFields?.returnPageUrl,
            status: status ? 1 : 0,
          },
          deviceConfigurationId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            deviceConfigurationId
              ? 'Configuration has been updated successfully.'
              : 'Configuration has been created successfully.'
          );
          dispatch(setDeiceConfigurationsListRefetch(true));
          return router.push(
            `/device-configurations${
              tableFilter?.deviceConfigurations || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={
          deviceConfigurationId ? 'Edit Configurations' : 'Add Configurations'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {deviceConfigurationId ? 'Edit' : 'Add'} Configurations
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {deviceConfigurationId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={deviceConfigurationId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/device-configurations${
                    tableFilter?.deviceConfigurations || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <SelectBox
            list={deviceProviderList}
            formik={formik}
            name='deviceProvider'
            label='Device Provider'
            placeHolder='-Select Device Provider-'
            optionKey='name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='consumerKey'
            label='Consumer Key'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='consumerSecret'
            label='Consumer Secret'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='callBackUrl'
            label='Call back Url'
            onBlur={() =>
              formik.setFieldValue(
                'callBackUrl',
                addHttpURL(formik?.values?.callBackUrl)
              )
            }
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='endPointUrl'
            label='End point Url'
            onBlur={() =>
              formik.setFieldValue(
                'endPointUrl',
                addHttpURL(formik?.values?.endPointUrl)
              )
            }
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='returnPageUrl'
            label='Return page Url'
            onBlur={() =>
              formik.setFieldValue(
                'returnPageUrl',
                addHttpURL(formik?.values?.returnPageUrl)
              )
            }
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddDeviceConfiguration,
  modulesAccess?.deviceConfigurations?.add
);
