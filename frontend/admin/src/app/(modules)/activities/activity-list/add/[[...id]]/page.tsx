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
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import SingleButton from '@/components/CheckBox/singleButton';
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
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { addHttpURL, getUpdatedFields } from '@common/helpers/defaults';
import { checkKeyExitOrNot } from '@common/helpers/date';
import { activityListAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  activityVisibilityList,
  pluginList,
} from '@common/mocks/organizations';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setActivitiesListRefetch } from '@/redux/slices/activitiesSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddActivity = () => {
  const params = useParams<{ id: string[] }>();
  const activityId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb(
    'Activity',
    activityListAdd(activityId ? 'Edit Activity' : 'Add Activity')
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
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    activityName: EMPTY_STRING,
    defaultDescription: EMPTY_STRING,
    categoryType: NULL,
    activityVisibility: NULL,
    organization: NULL,
    plugin: NULL,
    controller: EMPTY_STRING,
    action: EMPTY_STRING,
    addLink: EMPTY_STRING,
    externalLink: EMPTY_STRING,
    enableInActivityTracker: false,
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
        endpoints?.activities?.activity?.getOne,
        {
          id: activityId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          activityName: response?.data?.data?.activity_name || EMPTY_STRING,
          defaultDescription: response?.data?.data?.description || EMPTY_STRING,
          categoryType: response?.data?.data?.category || NULL,
          activityVisibility:
            _find(activityVisibilityList, {
              name: response?.data?.data?.accebility,
            }) || NULL,
          organization: response?.data?.data?.company || NULL,
          plugin:
            _find(pluginList, { id: response?.data?.data?.plugin }) || NULL,
          controller: response?.data?.data?.controller || EMPTY_STRING,
          action: response?.data?.data?.action || EMPTY_STRING,
          addLink: response.data.data.newlink || EMPTY_STRING,
          externalLink: response?.data?.data?.ext_link || EMPTY_STRING,
          enableInActivityTracker: response?.data?.data?.enable_activity_tracker
            ? true
            : false,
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
    if (activityId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    activityName: Yup.string().required('Activity name is required.'),
    categoryType: Yup.object().required('Activity type is required.'),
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
            ? endpoints?.activities?.activity?.update
            : endpoints?.activities?.activity?.create,
          {
            id: activityId ? activityId : UNDEFINED,
            activity_name: updatedFields?.activityName,
            description: updatedFields?.defaultDescription,
            category_id: values?.categoryType?.id,
            accebility: values?.activityVisibility?.id,
            org_id:
              values?.activityVisibility?.id === 1
                ? values?.organization?.id
                : UNDEFINED,
            plugin: checkKeyExitOrNot('plugin', updatedFields, 'select'),
            controller: updatedFields?.controller,
            action: updatedFields?.action,
            newlink: updatedFields?.addLink,
            ext_link: updatedFields?.externalLink,
            enable_activity_tracker: updatedFields?.hasOwnProperty(
              'enableInActivityTracker'
            )
              ? values?.enableInActivityTracker
                ? 1
                : 0
              : UNDEFINED,
            status: status ? 1 : 0,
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
            `/activities/activity-list${
              tableFilter?.activityList || EMPTY_STRING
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
            {activityId && (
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
                  `/activities/activity-list${
                    tableFilter?.activityList || EMPTY_STRING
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
          <Input
            formik={formik}
            type='textarea'
            name='defaultDescription'
            label='Default Description'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <SelectBox
            list={categoriesList}
            formik={formik}
            name='categoryType'
            label='Category Type'
            placeHolder='-Select Category Type-'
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
              marginBottom={15}
              required
            />
          )}
          <Typography variant='h2' marginTop={1.25} marginBottom={2.5}>
            Select Link
          </Typography>
          <SelectBox
            list={pluginList}
            formik={formik}
            name='plugin'
            label='Plugin'
            placeHolder='-Select Plugin-'
            optionKey='name'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='controller'
            label='Controller'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='action'
            label='Action'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='addLink'
            label='Add Link'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='externalLink'
            label='External Link'
            onBlur={() =>
              formik.setFieldValue(
                'externalLink',
                addHttpURL(formik?.values?.externalLink)
              )
            }
            marginBottom={15}
          />
          <SingleButton
            title='Enable In Activity Tracker'
            checked={formik?.values?.enableInActivityTracker}
            onClick={() =>
              formik.setFieldValue(
                'enableInActivityTracker',
                !formik?.values?.enableInActivityTracker
              )
            }
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddActivity,
  modulesAccess?.activities?.activityList?.add
);
