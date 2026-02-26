// Libraries
import * as Yup from 'yup';
import { useRef, useState } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _size from 'lodash/size';

// Common Components
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form } from '@/styles/common';
import SelectBox from '@/components/SelectBox';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import {
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { activityVisibilityList } from '@common/mocks/organizations';
import { healthCheckupProgramCheckList } from '@common/mocks/healthCheckupProgram';

// API
import { useApiQueries } from '@/api';

const AddPreventativeCareModal = ({
  organizationId,
  openModal,
  toggle,
  gerNewPreventativeCareList,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getListQuery, addUpdateQuery } = useApiQueries();

  const [loading, setLoading] = useState(false);
  const [activitiesListLoading, setActivitiesListLoading] =
    useState<boolean>(false);
  const [ageGroupListLoading, setAgeGroupListLoading] =
    useState<boolean>(false);
  const [activitiesList, setActivitiesList] = useState<any>(EMPTY_ARRAY);
  const [ageGroupList, setAgeGroupList] = useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    title: EMPTY_STRING,
    ageGroup: NULL,
    activityVisibility: activityVisibilityList[0],
    commonActivity: NULL,
    gender:
      healthCheckupProgramCheckList?.formInstructions?.physician?.gender[3],
    customAge:
      healthCheckupProgramCheckList?.formInstructions?.physician?.customAge[1],
    minAge: EMPTY_STRING,
    maxAge: EMPTY_STRING,
  });

  const getActivitiesList = async () => {
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery(
        '/activity/common-activity-list',
        {
          category_id: 20,
          is_age_common: 1,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        return setActivitiesListLoading(false);
      }
      setActivitiesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivitiesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getAgeGroupList = async () => {
    setAgeGroupListLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-checkup/age-group/list'
      );
      if (response?.data?.success) {
        setAgeGroupList(response?.data?.data);
        return setAgeGroupListLoading(false);
      }
      setAgeGroupListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setAgeGroupListLoading(false);
      return serverErrorToast(error);
    }
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    ageGroup: Yup.object().required('Age range is required.'),
    minAge: Yup.number()
      .min(18, 'Minimum required age is 18.')
      .test(
        'min-less-than-max',
        'Min age must be less than or equal to max age.',
        function (value: any) {
          const { maxAge } = this.parent;
          if (!value || !maxAge) return true;
          return parseFloat(value) <= parseFloat(maxAge);
        }
      )
      .notRequired(),
    maxAge: Yup.number()
      .min(18, 'Minimum required age is 18.')
      .test(
        'max-greater-than-min',
        'Max age must be greater than or equal to min age.',
        function (value: any) {
          const { minAge } = this.parent;
          if (!value || !minAge) return true;
          return parseFloat(value) >= parseFloat(minAge);
        }
      )
      .notRequired(),
  });

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (!values.minAge && !values.maxAge)
        return errorToast('At least one of min age or max age is required.');
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/health-checkup/age-activity/create',
          {
            title: values.title,
            group_type: values.ageGroup?.id,
            org_id: organizationId,
            accessibility: values?.activityVisibility?.id,
            common_activity_id: values.commonActivity?.id,
            gender: values?.gender?.value,
            min_age: values?.customAge?.value === 1 ? values.minAge : UNDEFINED,
            max_age: values?.customAge?.value === 1 ? values.maxAge : UNDEFINED,
          }
        );
        if (response?.data?.success) {
          successToast('Preventative Care has been added successfully.');
          gerNewPreventativeCareList(response?.data?.data);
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
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title='Add Preventative Care'
      yesButtonText='Submit'
      yesButtonLoading={loading}
      content={
        <Box>
          <Form onSubmit={formik.handleSubmit} noValidate>
            <Input
              formik={formik}
              type='text'
              label='Title'
              name='title'
              marginBottom={15}
              required
            />
            <SelectBox
              list={ageGroupList}
              formik={formik}
              name='ageGroup'
              label='Age Range'
              placeHolder='-Select Age Ranges-'
              onDropdownOpen={getAgeGroupList}
              onChange={(value: any) => {
                formik.setFieldValue(
                  'customAge',
                  healthCheckupProgramCheckList?.formInstructions?.physician
                    ?.customAge[0]
                );
                formik.setFieldValue('minAge', value?.group_min_age);
                formik.setFieldValue('maxAge', value?.group_max_age);
              }}
              optionKey='group_name'
              loading={ageGroupListLoading}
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
              disableClearable
            />
            <SelectBox
              list={activitiesList}
              formik={formik}
              name='commonActivity'
              label='A/G Common Activity'
              placeHolder='-Select A/G Common Activity-'
              onDropdownOpen={getActivitiesList}
              optionKey='activity_name'
              loading={activitiesListLoading}
              marginBottom={15}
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
            {formik?.values?.ageGroup && (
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

export default AddPreventativeCareModal;
