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
import Input from '@/components/Input';
import Button from '@/components/Button';
import TimePicker from '@/components/TimePicker';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import { addHttpURL } from '@common/helpers/defaults';
import withRole from '@/utils/withRole';
import {
  TIME_FORMATE,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import {
  setDatePickerFormat,
  passTimeFormatInRequest,
} from '@common/helpers/date';
import Meta from '@/utils/meta';
import { webinarsAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setWebinarsListRefetch,
  setListingData,
} from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddWebinars = () => {
  const params = useParams<{ id: string[] }>();
  const webinarId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Learning',
    webinarsAdd(webinarId ? 'Edit Webinar' : 'Add Webinar')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    videoLink: EMPTY_STRING,
    videoTimeDuration: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.learning?.webinars?.getOne,
        {
          id: webinarId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          title: response?.data?.data?.title || EMPTY_STRING,
          videoLink: response?.data?.data?.embedded_link || EMPTY_STRING,
          videoTimeDuration: setDatePickerFormat(
            response?.data?.data?.duration,
            true
          ),
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (webinarId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    videoLink: Yup.string().required('Video link is required.'),
    videoTimeDuration: Yup.object().required(
      'Video time duration is required.'
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: webinarId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          webinarId
            ? endpoints?.learning?.webinars?.update
            : endpoints?.learning?.webinars?.create,
          {
            id: webinarId ? webinarId : UNDEFINED,
            title: updatedFields?.title,
            embedded_link: updatedFields?.videoLink,
            duration: passTimeFormatInRequest(
              updatedFields.videoTimeDuration,
              TIME_FORMATE.HH_MM_SS
            ),
          },
          webinarId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            webinarId
              ? 'Webinar has been updated successfully.'
              : 'Webinar has been created successfully.'
          );
          dispatch(setWebinarsListRefetch(true));
          dispatch(setListingData({ listingType: 'webinars', refresh: true }));
          return router.push(
            `/learning/webinars${tableFilter?.webinars || EMPTY_STRING}`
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
      <Meta title={webinarId ? 'Edit Webinar' : 'Add Webinar'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {webinarId ? 'Edit' : 'Add'} Webinar
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={webinarId ? 'Update' : 'Create'}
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
                  `/learning/webinars${tableFilter?.webinars || EMPTY_STRING}`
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
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='videoLink'
            label='Video Link'
            onBlur={() =>
              formik.setFieldValue(
                'videoLink',
                addHttpURL(formik?.values?.videoLink)
              )
            }
            marginBottom={15}
            required
          />
          <TimePicker
            formik={formik}
            name='videoTimeDuration'
            label='Video Time Duration'
            format={TIME_FORMATE.HH_MM_SS}
            marginBottom={15}
            timer
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddWebinars,
  modulesAccess?.questions?.quizzes?.webinars?.add
);
