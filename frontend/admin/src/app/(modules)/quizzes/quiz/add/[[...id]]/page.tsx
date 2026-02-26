'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import FocusError from '@/components/FocusError';
import SelectBox from '@/components/SelectBox';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SUPPORTED_IMAGE_EXTENSIONS,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { quizAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { quizCheckList } from '@common/mocks/quiz';
import { getUpdatedFields } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setQuizzesListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';

const AddQuiz = () => {
  const params = useParams<{ id: string[] }>();
  const quizId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Questions', quizAdd(quizId ? 'Edit Quiz' : 'Add Quiz'));
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [quizBannerLoading, setQuizBannerLoading] = useState(true);
  const [quizCategoriesListLoading, setQuizCategoriesListLoading] =
    useState(false);
  const [quizCategoriesList, setQuizCategoriesList] = useState(EMPTY_ARRAY);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    quizName: EMPTY_STRING,
    quizDescription: EMPTY_STRING,
    quizBanner: NULL,
    quizCategory: NULL,
    questionsPage: quizCheckList?.questionsPage[0],
    questionPerPage: EMPTY_STRING,
  });

  const getQuizCategoriesList = async () => {
    setQuizCategoriesListLoading(true);
    try {
      const response: any = await getListQuery('/quiz/categories/list');
      if (response?.data?.success) {
        setQuizCategoriesList(response?.data?.data);
        return setQuizCategoriesListLoading(false);
      }
      setQuizCategoriesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setQuizCategoriesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/quizzes/get-one', {
        id: quizId,
        selected_org: 1,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          quizName: response?.data?.data?.quiz_name || EMPTY_STRING,
          quizDescription:
            response?.data?.data?.quiz_description || EMPTY_STRING,
          quizBanner: response?.data?.data?.image
            ? {
                file: NULL,
                uploadedFileView: `${
                  response?.data?.data?.image
                }?${Date.now()}`,
              }
            : NULL,
          quizCategory: response?.data?.data?.category || NULL,
          questionsPage:
            _find(quizCheckList?.questionsPage, {
              value: response?.data?.data?.question_per_page,
            }) || quizCheckList?.questionsPage[0],
          questionPerPage:
            response?.data?.data?.num_of_questions || EMPTY_STRING,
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
    if (quizId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    quizName: Yup.string().required('Quiz name is required.'),
    quizCategory: Yup.object().required('Quiz category is required.'),
    questionPerPage: Yup.string().when('questionsPage', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Question per page is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: quizId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      let data: any = new FormData();
      if (quizId) data.append('id', quizId);
      if (updatedFields?.quizBanner?.file) {
        data.append('image', updatedFields?.quizBanner?.file);
      } else {
        if (updatedFields?.hasOwnProperty('quizBanner'))
          data.append('image', EMPTY_STRING);
      }
      if (updatedFields?.quizName)
        data.append('quiz_name', updatedFields?.quizName);
      if (
        updatedFields?.quizDescription ||
        updatedFields?.hasOwnProperty('quizDescription')
      )
        data.append('quiz_description', updatedFields?.quizDescription);
      if (updatedFields?.quizCategory)
        data.append('cat_id', updatedFields?.quizCategory?.id);
      data.append('question_per_page', values?.questionsPage?.value);
      if (values?.questionsPage?.value === 1)
        data.append('num_of_questions', values?.questionPerPage);
      data.append('status', status ? 1 : 0);
      try {
        const response: any = await addUpdateQuery(
          quizId ? '/quiz/quizzes/update' : '/quiz/quizzes/create',
          data,
          quizId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            quizId
              ? 'Quiz has been updated successfully.'
              : 'Quiz has been created successfully.'
          );
          dispatch(setQuizzesListRefetch(true));
          return router.push(
            `/quizzes/quiz${tableFilter?.quizList || EMPTY_STRING}`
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
      <Meta title={quizId ? 'Edit Quiz' : 'Add Quiz'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>{quizId ? 'Edit' : 'Add'} Quiz</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {quizId && (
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
              text={quizId ? 'Update' : 'Create'}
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
                  `/quizzes/quiz${tableFilter?.quizList || EMPTY_STRING}`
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
            name='quizName'
            label='Quiz Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='quizDescription'
            label='Quiz Description'
            marginBottom={2}
          />
          <File
            formik={formik}
            name='quizBanner'
            label='Quiz Banner'
            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
            message='(Type : JPG, PNG, or JPEG only)'
            marginBottom={15}
          />
          <UploadedFileView
            show={
              formik?.values?.quizBanner?.fileView ||
              formik?.values?.quizBanner?.uploadedFileView
            }
            src={
              formik?.values?.quizBanner?.fileView ||
              formik?.values?.quizBanner?.uploadedFileView
            }
            alt='Quiz Banner'
            loading={quizBannerLoading}
            setLoading={setQuizBannerLoading}
            onClick={() => formik.setFieldValue('quizBanner', NULL)}
            marginBottom={15}
          />
          <SelectBox
            list={quizCategoriesList}
            formik={formik}
            name='quizCategory'
            label='Quiz Category'
            placeHolder='-Select Quiz Category-'
            onDropdownOpen={getQuizCategoriesList}
            optionKey='name'
            loading={quizCategoriesListLoading}
            marginBottom={15}
            required
          />
          <RadioGroupButtons
            label='Questions Per Page'
            list={quizCheckList?.questionsPage}
            checked={formik?.values?.questionsPage}
            onClick={(value: any) =>
              formik.setFieldValue('questionsPage', value)
            }
            marginBottom={formik?.values?.questionsPage?.value === 1 ? 2 : 0}
          />
          {formik?.values?.questionsPage?.value === 1 && (
            <Input
              formik={formik}
              type='number'
              name='questionPerPage'
              label='How Many Question Per Page?'
              minValue={1}
              required
            />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddQuiz,
  modulesAccess?.questions?.quizzes?.quizes?.add
);
