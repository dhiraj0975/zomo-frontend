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
import Button from '@/components/Button';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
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
import {
  addHttpURL,
  setDefaultCheckList,
  getCheckListValues,
  getUpdatedFields,
} from '@common/helpers/defaults';
import { checkKeyExitOrNot } from '@common/helpers/date';
import { categoriesAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { pluginList } from '@common/mocks/organizations';
import { activityTrackerCheckList } from '@common/mocks/activityTracker';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState, dispatch } from '@/redux/store';
import { setCategoriesListRefetch } from '@/redux/slices/activitiesSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddCategory = () => {
  const params = useParams<{ id: string[] }>();
  const categoryId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();

  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Activity',
    categoriesAdd(categoryId ? 'Edit Category' : 'Add Category')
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
    defaultDescription: EMPTY_STRING,
    plugin: NULL,
    controller: EMPTY_STRING,
    action: EMPTY_STRING,
    addLink: EMPTY_STRING,
    externalLink: EMPTY_STRING,
    checkList: activityTrackerCheckList.category,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.activities?.category?.getOne,
        {
          id: categoryId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          categoryName: response?.data?.data?.category_name || EMPTY_STRING,
          defaultDescription: response?.data?.data?.description || EMPTY_STRING,
          checkList: setDefaultCheckList(
            formik?.values?.checkList,
            response?.data?.data
          ),
          plugin:
            _find(pluginList, { id: response?.data?.data?.plugin }) || NULL,
          controller: response?.data?.data?.controller || EMPTY_STRING,
          action: response?.data?.data?.action || EMPTY_STRING,
          addLink: response.data.data.newlink || EMPTY_STRING,
          externalLink: response?.data?.data?.ext_link || EMPTY_STRING,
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
            ? endpoints?.activities?.category?.update
            : endpoints?.activities?.category?.create,
          {
            id: categoryId ? categoryId : UNDEFINED,
            category_name: updatedFields?.categoryName,
            description: updatedFields?.defaultDescription,
            plugin: checkKeyExitOrNot('plugin', updatedFields, 'select'),
            controller: updatedFields?.controller,
            action: updatedFields?.action,
            newlink: updatedFields?.addLink,
            ext_link: updatedFields?.externalLink,
            status: status ? 1 : 0,
            ...getCheckListValues(values?.checkList),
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
            `/activities/category-list${
              tableFilter?.categories || EMPTY_STRING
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
                  `/activities/category-list${
                    tableFilter?.categories || EMPTY_STRING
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
          <CheckBoxGroupButtons
            label='Select which options are applicable for adding activity within category to campaign'
            list={formik?.values?.checkList}
            onClick={(newList: any) =>
              formik.setFieldValue('checkList', newList)
            }
            marginBottom={2}
          />
          <Typography variant='h2' marginTop={2.5} marginBottom={2.5}>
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
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddCategory,
  modulesAccess?.activities?.categoryList?.add
);
