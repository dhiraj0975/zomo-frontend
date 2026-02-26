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
import TextFormatter from '@/components/TextFormatter';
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
import { quizCategoryAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setCategoriesListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddCategories = () => {
  const params = useParams<{ id: string[] }>();
  const categoryId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Learning',
    quizCategoryAdd(categoryId ? 'Edit Category' : 'Add Category')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    categoryName: EMPTY_STRING,
    categoryDescription: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.learning?.categories?.getOne,
        {
          id: categoryId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          categoryName: response?.data?.data?.name || EMPTY_STRING,
          categoryDescription:
            response?.data?.data?.description || EMPTY_STRING,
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
    if (categoryId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    categoryName: Yup.string().required('Category name is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: categoryId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          categoryId
            ? endpoints?.learning?.categories?.update
            : endpoints?.learning?.categories?.create,
          {
            id: categoryId ? categoryId : UNDEFINED,
            name: updatedFields?.categoryName,
            description: updatedFields?.categoryDescription,
            status: status ? 1 : 0,
          },
          categoryId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            categoryId
              ? 'Category has been updated successfully.'
              : 'Category has been created successfully.'
          );
          dispatch(setCategoriesListRefetch(true));
          return router.push(
            `/learning/categories${tableFilter?.quizCategory || EMPTY_STRING}`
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
        title={categoryId ? 'Edit Category' : 'Add Category'}
        description=''
      />

      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {categoryId ? 'Edit' : 'Add'} Category
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {categoryId && (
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
              text={categoryId ? 'Update' : 'Create'}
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
                  `/learning/categories${
                    tableFilter?.quizCategory || EMPTY_STRING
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
          <TextFormatter
            formik={formik}
            name='categoryDescription'
            label='Category Description'
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddCategories,
  modulesAccess?.questions?.quizzes?.categories?.add
);
