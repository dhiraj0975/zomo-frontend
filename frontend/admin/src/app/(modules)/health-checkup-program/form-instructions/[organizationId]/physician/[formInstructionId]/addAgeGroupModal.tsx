// Libraries
import * as Yup from 'yup';
import { useRef, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Common Components
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING, UNDEFINED, NULL } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

// API
import { useApiQueries } from '@/api';

const AddAgeGroupModal = ({
  openModal,
  toggle,
  gerNewPreventativeCareList,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    ageGroupName: EMPTY_STRING,
    gender: NULL,
    customAge:
      healthCheckupProgramCheckList?.formInstructions?.physician?.customAge[1],
    minAge: EMPTY_STRING,
    maxAge: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    ageGroupName: Yup.string().required('Age group name is required.'),
    minAge: Yup.number().when('customAge', (condition, schema) =>
      condition[0]?.value === 1
        ? schema
            .min(18, 'Minimum required age is 18.')
            .test(
              'is-less-than-max',
              'Min age must be less than or equal to max age.',
              function (value: any) {
                const { maxAge } = this.parent;
                if (!value || !maxAge) {
                  return true; // Skip validation if either value is not provided
                }
                const minimum = parseFloat(value);
                const maximum = parseFloat(maxAge);
                return minimum <= maximum;
              }
            )
        : schema.notRequired()
    ),
    maxAge: Yup.number().when('customAge', (condition, schema) =>
      condition[0]?.value === 1
        ? schema
            .min(18, 'Minimum required age is 18.')
            .test(
              'is-greater-than-min',
              'Max age must be greater than or equal to min age.',
              function (value: any) {
                const { minAge } = this.parent;
                if (!value || !minAge) {
                  return true; // Skip validation if either value is not provided
                }
                const maximum = parseFloat(value);
                const minimum = parseFloat(minAge);
                return maximum >= minimum;
              }
            )
        : schema.notRequired()
    ),
  });

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/age-group/create',
          {
            group_name: values.ageGroupName,
            gender: values?.gender?.value,
            group_min_age:
              values?.customAge?.value === 1 ? values.minAge : UNDEFINED,
            group_max_age:
              values?.customAge?.value === 1 ? values.maxAge : UNDEFINED,
            created_by: 1,
            status: 1,
          }
        );
        if (response?.data?.success) {
          successToast('Age group has been created successfully.');
          setLoading(false);
          closeModel();
          return;
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Add Age Group'
      yesButtonText='Submit'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              name='ageGroupName'
              label='Age Group Name'
              marginBottom={15}
              required
            />
            <RadioGroupButtons
              label='Gender'
              list={
                healthCheckupProgramCheckList?.formInstructions?.physician
                  ?.gender
              }
              checked={formik?.values?.gender}
              onClick={(value: any) =>
                formik.setFieldValue(
                  'gender',
                  formik?.values?.gender !== value ? value : NULL
                )
              }
              marginBottom={2}
            />
            <RadioGroupButtons
              label='Custom Age'
              list={
                healthCheckupProgramCheckList?.formInstructions?.physician
                  ?.customAge
              }
              checked={formik?.values?.customAge}
              onClick={(value: any) => formik.setFieldValue('customAge', value)}
              marginBottom={2}
            />
            {formik?.values?.customAge?.value === 1 && (
              <Grid container columnSpacing={2.5}>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='minAge'
                    label='Minimum age'
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                  <Input
                    formik={formik}
                    type='number'
                    name='maxAge'
                    label='Maximin age'
                  />
                </Grid>
              </Grid>
            )}
            {!loading && (
              <button ref={buttonRef} type='submit' className='hide' />
            )}
          </Form>
        </Box>
      }
    />
  );
};

export default AddAgeGroupModal;
