'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import { communicationCheckList } from '@common/mocks/communication';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { emailConfigureAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setEmailConfiguresListRefetch } from '@/redux/slices/communicationSlice';

// API
import { useApiQueries } from '@/api';

const AddEmailConfigure = () => {
  const params = useParams<{ id: string[] }>();
  const emailConfigureId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Communication',
    emailConfigureAdd(
      emailConfigureId ? 'Edit Email Configure' : 'Add Email Configure'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState({
    senderFirstName: EMPTY_STRING,
    senderLastName: EMPTY_STRING,
    senderEmail: EMPTY_STRING,
    source: communicationCheckList?.source[0],
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/communication/email-configs/get-one',
        {
          id: emailConfigureId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          senderFirstName: response?.data?.data?.first_name || EMPTY_STRING,
          senderLastName: response?.data?.data?.last_name || EMPTY_STRING,
          senderEmail: response?.data?.data?.email || EMPTY_STRING,
          source:
            _find(communicationCheckList?.source, {
              value: response?.data?.data?.source,
            }) || communicationCheckList?.source[0],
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
    if (emailConfigureId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    senderFirstName: Yup.string().required('Sender first name is required.'),
    senderLastName: Yup.string().required('Sender last name is required.'),
    senderEmail: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .required('Sender email is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: emailConfigureId ? true : false,
    onSubmit: async (values) => {
      try {
        const updatedFields = getUpdatedFields(initialValues, values);
        if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
        setButtonLoading(true);
        const response: any = await addUpdateQuery(
          emailConfigureId
            ? '/communication/email-configs/update'
            : '/communication/email-configs/create',
          {
            id: emailConfigureId ? emailConfigureId : UNDEFINED,
            first_name: updatedFields?.senderFirstName,
            last_name: updatedFields?.senderLastName,
            email: updatedFields?.senderEmail,
            source: updatedFields?.source?.value,
            status: status ? 1 : 0,
          },
          emailConfigureId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            emailConfigureId
              ? 'Email configure has been updated successfully.'
              : 'Email configure has been created successfully.'
          );
          dispatch(setEmailConfiguresListRefetch(true));
          return router.push(
            `/communication/email-configure${
              tableFilter?.communication || EMPTY_STRING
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
          emailConfigureId ? 'Edit Email Configure' : 'Add Email Configure'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {emailConfigureId ? 'Edit' : 'Add'} Email Configure
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {emailConfigureId && (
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
              text={emailConfigureId ? 'Update' : 'Create'}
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
                  `/communication/email-configure${
                    tableFilter?.communication || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='senderFirstName'
            label='Sender First Name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='senderLastName'
            label='Sender Last Name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='senderEmail'
            label='Sender Email'
            marginBottom={15}
            required
          />
          <RadioGroupButtons
            label='Source'
            list={communicationCheckList?.source}
            checked={formik?.values?.source}
            onClick={(value: any) => formik.setFieldValue('source', value)}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddEmailConfigure,
  modulesAccess?.communication?.emailConfigure?.add
);
