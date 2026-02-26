'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';
import _replace from 'lodash/replace';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import ColorInput from '@/components/ColorsSection/input';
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
import { challengeActivitiesListAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setActivityListRefetch } from '@/redux/slices/challengesSlice';

// API
import { useApiQueries } from '@/api';

const AddActivity = () => {
  const params = useParams<{ id: string[] }>();
  const activityId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Activity',
    challengeActivitiesListAdd(activityId ? 'Edit Activity' : 'Add Activity')
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    activityName: EMPTY_STRING,
    activityDescription: EMPTY_STRING,
    colorCode: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/challenge/challenge-activity/get-one',
        {
          id: activityId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          activityName: response?.data?.data?.activity_name || EMPTY_STRING,
          activityDescription:
            response?.data?.data?.activity_desc || EMPTY_STRING,
          colorCode: response?.data?.data?.colorcode
            ? `#${response?.data?.data?.colorcode}`
            : EMPTY_STRING,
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
    if (activityId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    activityName: Yup.string().required('Activity name is required.'),
    activityDescription: Yup.string().required(
      'Activity description is required.'
    ),
    colorCode: Yup.string().required('Color code is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: activityId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          activityId
            ? '/challenge/challenge-activity/update'
            : '/challenge/challenge-activity/create',
          {
            id: activityId ? activityId : UNDEFINED,
            activity_name: updatedFields?.activityName,
            activity_desc: updatedFields?.activityDescription,
            colorcode: updatedFields?.colorCode
              ? _replace(updatedFields?.colorCode, '#', EMPTY_STRING)
              : UNDEFINED,
          },
          activityId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            activityId
              ? 'Activity has been updated successfully.'
              : 'Activity has been created successfully.'
          );
          dispatch(setActivityListRefetch(true));
          return router.push(
            `/challenges/activities${
              tableFilter?.challengeActivities || EMPTY_STRING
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
        title={activityId ? 'Edit Activity' : 'Add Activity'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {activityId ? 'Edit' : 'Add'} Activity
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
              text={activityId ? 'Update' : 'Create'}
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
                  `/challenges/activities${
                    tableFilter?.challengeActivities || EMPTY_STRING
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
            name='activityName'
            label='Activity Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='activityDescription'
            label='Activity Description'
            marginBottom={2}
            required
          />
          <ColorInput
            formik={formik}
            label='Color Code'
            name='colorCode'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddActivity,
  modulesAccess?.challenges?.activities?.add
);
