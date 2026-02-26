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
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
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
import { availableLanguagesAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// API
import { useApiQueries } from '@/api';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setLanguagesListRefetch,
  setChangeLanguagesOrderListRefetch,
} from '@/redux/slices/languagesSlice';

const AddAvailableLanguage = () => {
  const params = useParams<{ id: string[] }>();
  const availableLanguageId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Languages',
    availableLanguagesAdd(
      availableLanguageId ? 'Edit Available Language' : 'Add Available Language'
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
    title: EMPTY_STRING,
    native: NULL,
    alias: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/languages/get-one', {
        id: availableLanguageId,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          title: response?.data?.data?.title || EMPTY_STRING,
          native: response?.data?.data?.native || EMPTY_STRING,
          alias: response?.data?.data?.alias || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (availableLanguageId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    native: Yup.string().required('Native is required.'),
    alias: Yup.string().required('Alias is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: availableLanguageId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          availableLanguageId ? '/languages/update' : '/languages/create',
          {
            id: availableLanguageId ? availableLanguageId : UNDEFINED,
            title: updatedFields?.title,
            native: updatedFields?.native,
            alias: updatedFields?.alias,
            weight: 1,
            status: status ? 1 : 0,
          },
          availableLanguageId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            availableLanguageId
              ? 'Languages has been updated successfully.'
              : 'Languages has been created successfully.'
          );
          dispatch(setLanguagesListRefetch(true));
          dispatch(setChangeLanguagesOrderListRefetch(true));
          return router.push(
            `/languages/available-languages${
              tableFilter?.languages || EMPTY_STRING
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
          availableLanguageId
            ? 'Edit Available Language'
            : 'Add Available Language'
        }
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {availableLanguageId ? 'Edit' : 'Add'} Language
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {availableLanguageId && (
              <Box>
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
              </Box>
            )}
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={availableLanguageId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/languages/available-languages${
                      tableFilter?.languages || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='native'
            label='Native'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='alias'
            label='Alias'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddAvailableLanguage,
  modulesAccess?.languages?.availableLanguages?.add
);
