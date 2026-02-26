'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NO_CHANGES_FOUND,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { quizSectionView } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setSectionsListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';

const AddSection = () => {
  const params = useParams<{ quizId: string; id: string[] }>();
  const quizId = params?.quizId ? parseInt(params.quizId) : NULL;
  const sectionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Questions',
    quizSectionView(quizId, sectionId ? 'Edit Section' : 'Add Section')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    sectionName: EMPTY_STRING,
    sectionDescription: EMPTY_STRING,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/section/get-one', {
        id: sectionId,
        quiz_id: quizId,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          sectionName: response?.data?.data?.name || EMPTY_STRING,
          sectionDescription: response?.data?.data?.description || EMPTY_STRING,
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
    if (!quizId) {
      setLoading(true);
      return errorToast('Quiz id is required.');
    }
    if (sectionId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    sectionName: Yup.string().required('Section name is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: sectionId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          sectionId ? '/quiz/section/update' : '/quiz/section/create',
          {
            id: sectionId ? sectionId : UNDEFINED,
            quiz_id: quizId,
            name: updatedFields?.sectionName,
            description: updatedFields?.sectionDescription,
          },
          sectionId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            sectionId
              ? 'Section has been updated successfully.'
              : 'Section has been created successfully.'
          );
          dispatch(setSectionsListRefetch(true));
          return router.push(
            `/quizzes/quiz/${quizId}/view-sections${
              tableFilter?.quizSections || EMPTY_STRING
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
      <Meta title={sectionId ? 'Edit Section' : 'Add Section'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {sectionId ? 'Edit' : 'Add'} Section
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
              text={sectionId ? 'Update' : 'Create'}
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
                  `/quizzes/quiz/${quizId}/view-sections${
                    tableFilter?.quizSections || EMPTY_STRING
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
            name='sectionName'
            label='Section Name'
            marginBottom={15}
            required
          />
          <TextFormatter
            formik={formik}
            name='sectionDescription'
            label='Section Description'
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddSection,
  modulesAccess?.questions?.quizzes?.quizes?.viewSections?.add
);
