'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import TextFormatter from '@/components/TextFormatter';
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
  UNDEFINED,
  NO_CHANGES_FOUND,
  EMPTY_ARRAY,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { diseaseFormAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  convertStringToArray,
  getMultipleSelectBoxIds,
  getUpdatedFields,
} from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setDiseasesFormsListRefetch } from '@/redux/slices/diseaseManagementSlice';

// API
import { useApiQueries } from '@/api';

const AddDiseaseForm = () => {
  const params = useParams<{ id: string[] }>();
  const diseaseFormId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  useBreadcrumb(
    'Disease Management',
    diseaseFormAdd(diseaseFormId ? 'Edit Disease Form' : 'Add Disease Form')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [diseasesListLoading, setDiseasesListLoading] = useState(false);
  const [diseasesList, setDiseasesList] = useState(EMPTY_ARRAY);
  const [standerOfCaresList, setStanderOfCaresList] = useState(EMPTY_ARRAY);
  const [initialValues, setInitialValues] = useState<any>({
    formID: EMPTY_STRING,
    title: EMPTY_STRING,
    diseaseType: NULL,
    standerOfCases: EMPTY_ARRAY,
    coverPage: EMPTY_STRING,
    instructionsPage: EMPTY_STRING,
  });

  const getDiseaseList = async () => {
    setDiseasesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/disease-management/diseases/list'
      );
      if (response?.data?.success) {
        setDiseasesList(response?.data?.data);
        return setDiseasesListLoading(false);
      }
      setDiseasesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setDiseasesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getStanderOfCaseList = async (
    value: any,
    list?: any,
    newInitialValues?: any
  ) => {
    setDiseasesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/disease-management/standard-care/list',
        { id: value?.id }
      );
      if (response?.data?.success) {
        setStanderOfCaresList(response?.data?.data);
        const selectedIds = convertStringToArray(list);
        const standerOfCases = _filter(response?.data?.data, (list: any) =>
          _includes(selectedIds, list?.id)
        );
        setDiseasesListLoading(false);
        if (newInitialValues) {
          return setInitialValues({
            ...newInitialValues,
            standerOfCases: standerOfCases,
          });
        }
        return formik.setFieldValue('standerOfCases', standerOfCases);
      }
      setDiseasesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setDiseasesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/disease-management/forms/get-one',
        {
          id: diseaseFormId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          formID: response?.data?.data?.code || EMPTY_STRING,
          title: response?.data?.data?.title || EMPTY_STRING,
          diseaseType: response?.data?.data?.disease || NULL,
          coverPage: response?.data?.data?.coverpage_text || EMPTY_STRING,
          instructionsPage:
            response?.data?.data?.instructions_text || EMPTY_STRING,
        };
        getStanderOfCaseList(
          response?.data?.data?.disease,
          response?.data?.data?.standard_id,
          newInitialValues
        );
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
    getDiseaseList();
    if (diseaseFormId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    formID: Yup.string().required('Form id is required.'),
    title: Yup.string().required('Title is required.'),
    diseaseType: Yup.object().required('Disease type name is required.'),
    standerOfCases: Yup.array()
      .required('Stander of case is required.')
      .min(1, 'Please select at least one stander of case.'),
    coverPage: Yup.string().required('Cover page is required.'),
    instructionsPage: Yup.string().required('Instructions page is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: diseaseFormId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          diseaseFormId
            ? '/disease-management/forms/update'
            : '/disease-management/forms/create',
          {
            id: diseaseFormId ? diseaseFormId : UNDEFINED,
            code: updatedFields?.formID,
            title: updatedFields?.title,
            disease_id: updatedFields?.diseaseType?.id,
            coverpage_text: updatedFields?.coverPage,
            instructions_text: updatedFields?.instructionsPage,
            standard_id: getMultipleSelectBoxIds(updatedFields?.standerOfCases),
          },
          diseaseFormId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            diseaseFormId
              ? 'Disease form has been updated successfully.'
              : 'Disease form has been created successfully.'
          );
          dispatch(setDiseasesFormsListRefetch(true));
          return router.push(
            `/disease-management/disease-forms${
              tableFilter?.diseaseForms || EMPTY_STRING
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
        title={diseaseFormId ? 'Edit Disease Form' : 'Add Disease Form'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {diseaseFormId ? 'Edit' : 'Add'} Disease Form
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
              text={diseaseFormId ? 'Update' : 'Create'}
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
                  `/disease-management/disease-forms${
                    tableFilter?.diseaseForms || EMPTY_STRING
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
            name='formID'
            label='Form ID'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <SelectBox
            list={diseasesList}
            formik={formik}
            name='diseaseType'
            label='Disease Type'
            placeHolder='-Select Disease Type-'
            optionKey='title'
            onChange={(value: any) => getStanderOfCaseList(value)}
            marginBottom={15}
            disabled={diseaseFormId}
            required
          />
          <SelectBox
            list={standerOfCaresList}
            formik={formik}
            name='standerOfCases'
            label='Stander Of Cases'
            placeHolder='-Select Stander Of Cases-'
            optionKey='title'
            loading={diseasesListLoading}
            marginBottom={15}
            multiple
            required
          />
          <TextFormatter
            formik={formik}
            name='coverPage'
            label='Cover Page'
            marginBottom={2}
            required
          />
          <TextFormatter
            formik={formik}
            name='instructionsPage'
            label='Instructions Page'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddDiseaseForm,
  modulesAccess?.diseaseManagement?.diseaseForms?.add
);
