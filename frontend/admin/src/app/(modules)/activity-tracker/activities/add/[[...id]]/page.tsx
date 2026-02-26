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
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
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
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { activitiesAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { activityVisibilityList } from '@common/mocks/organizations';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setActivitiesListRefetch } from '@/redux/slices/activityTrackerSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddActivity = () => {
  const params = useParams<{ id: string[] }>();
  const activityId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { addUpdateQuery, getOneQuery, getListQuery } = useApiQueries();

  useBreadcrumb(
    'Activity Tracker',
    activitiesAdd(activityId ? 'Edit Activity' : 'Add Activity')
  );
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [categoriesListLoading, setCategoriesListLoading] = useState(false);
  const [categoriesList, setCategoriesList] = useState(EMPTY_ARRAY);
  const [initialValues, setInitialValues] = useState<any>({
    activityName: EMPTY_STRING,
    activityType: NULL,
    activityVisibility: NULL,
    organization: NULL,
  });

  const getCategoriesList = async () => {
    setCategoriesListLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.activities?.category?.list,
        {
          status: 1,
        }
      );
      if (response?.data?.success) {
        setCategoriesList(response?.data?.data);
        return setCategoriesListLoading(false);
      }
      setCategoriesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setCategoriesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.activityTracker?.activities?.getOne,
        {
          id: activityId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          activityName: response?.data?.data?.activity_name || EMPTY_STRING,
          activityType: response?.data?.data?.category || NULL,
          activityVisibility:
            _find(activityVisibilityList, {
              name: response?.data?.data?.accebility,
            }) || NULL,
          organization: response?.data?.data?.company || NULL,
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
    activityType: Yup.object().required('Activity type is required.'),
    activityVisibility: Yup.object().required(
      'Activity visibility is required.'
    ),
    organization: Yup.object().when('activityVisibility', (condition, schema) =>
      condition[0]?.id === 1
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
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
            ? endpoints?.activityTracker?.activities?.update
            : endpoints?.activityTracker?.activities?.create,
          {
            enable_activity_tracker: 1,
            id: activityId ? activityId : UNDEFINED,
            activity_name: updatedFields?.activityName,
            category_id: updatedFields?.activityType?.id,
            accebility: updatedFields?.activityVisibility?.id,
            org_id:
              values?.activityVisibility?.id === 1
                ? updatedFields?.organization?.id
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
          dispatch(setActivitiesListRefetch(true));
          return router.push(
            `/activity-tracker/activities${
              tableFilter?.activityTracker || EMPTY_STRING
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
                  `/activity-tracker/activities${
                    tableFilter?.activityTracker || EMPTY_STRING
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
          <SelectBox
            list={categoriesList}
            formik={formik}
            name='activityType'
            label='Activity Type'
            placeHolder='-Select Activity Type-'
            onDropdownOpen={getCategoriesList}
            optionKey='category_name'
            loading={categoriesListLoading}
            marginBottom={15}
            required
          />
          <SelectBox
            list={activityVisibilityList}
            formik={formik}
            name='activityVisibility'
            label='Activity Visibility'
            placeHolder='-Select Activity Visibility-'
            optionKey='name'
            marginBottom={15}
            required
          />
          {formik?.values?.activityVisibility?.id === 1 && (
            <SelectBox
              list={organizationsList}
              formik={formik}
              name='organization'
              label='Organization'
              placeHolder='-Select Organization-'
              onDropdownOpen={() =>
                dispatch(setOrganizationsList(getListQuery))
              }
              optionKey='company_name'
              loading={isLoading === 'organizations'}
              required
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddActivity,
  modulesAccess?.activityTracker?.activities?.add
);
