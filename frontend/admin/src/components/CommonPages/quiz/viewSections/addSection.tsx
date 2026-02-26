// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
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
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NO_CHANGES_FOUND,
  EMPTY_STRING,
  UNDEFINED,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setSectionsListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const AddSection = ({
  routePath,
  quizId,
  sectionId,
  webinarId,
}: {
  routePath: string;
  quizId: number | null;
  sectionId: number | null;
  webinarId?: number | null;
}) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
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
      const response: any = await getOneQuery(
        endpoints?.learning?.quiz?.viewSections?.getOne,
        {
          id: sectionId,
          quiz_id: quizId,
        }
      );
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
          sectionId
            ? endpoints?.learning?.quiz?.viewSections?.update
            : endpoints?.learning?.quiz?.viewSections?.create,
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
            `${routePath}${tableFilter?.quizSections || EMPTY_STRING}`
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
                  `${routePath}${tableFilter?.quizSections || EMPTY_STRING}`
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

export default AddSection;
