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
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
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
import { eventCategoryAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setCategoriesListRefetch } from '@/redux/slices/eventsSlice';

// API
import { useApiQueries } from '@/api';

const AddEventCategory = () => {
  const params = useParams<{ id: string[] }>();
  const eventCategoryId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, addUpdateQuery, getOneQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Events',
    eventCategoryAdd(eventCategoryId ? 'Edit Category' : 'Add Category')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    categoryName: EMPTY_STRING,
    organization: NULL,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/events/category/get-one', {
        id: eventCategoryId,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          categoryName: response?.data?.data?.category_name || EMPTY_STRING,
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
    if (eventCategoryId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    categoryName: Yup.string().required('Category name is required.'),
    organization: Yup.object().required('Organization is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: eventCategoryId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          eventCategoryId
            ? '/events/category/update'
            : '/events/category/create',
          {
            id: eventCategoryId ? eventCategoryId : UNDEFINED,
            category_name: values?.categoryName,
            c_companies_id: values?.organization?.id,
          },
          eventCategoryId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            eventCategoryId
              ? 'Event category has been updated successfully.'
              : 'Event category has been created successfully.'
          );
          dispatch(setCategoriesListRefetch(true));
          return router.push(
            `/events/event-categories${
              tableFilter?.eventCategory || EMPTY_STRING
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
        title={eventCategoryId ? 'Edit Category' : 'Add Category'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {eventCategoryId ? 'Edit' : 'Add'} Category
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
              text={eventCategoryId ? 'Update' : 'Create'}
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
                  `/events/event-categories${
                    tableFilter?.eventCategory || EMPTY_STRING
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
            name='categoryName'
            label='Category Name'
            marginBottom={15}
            required
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddEventCategory,
  modulesAccess?.events?.eventCategories?.add
);
