'use client';

// Libraries
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import _isEmpty from 'lodash/isEmpty';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';

// Material-UI Components
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';

// Common Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import SelectBox from '@/components/SelectBox';

// Styles
import { Form } from '@/styles/common';

// Utils
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Mock Data
import { recipeTypeList } from '@common/mocks/challenges';

// Contexts
import useAuth from '@/contexts/useAuth';
import { fetchMyChallengeWidgetsList } from '@/redux/slices/userSlices/myChallengeSlice';
import { dispatch } from '@/redux/store';
import StyledDropZone from '@/components/DropZone';
import TextFormatter from '@/components/TextFormatter';
import { useTranslation } from '@/contexts/LangContext';

const RecipeChallengeForm = ({ chData, refreshList }: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [file, setFile] = useState(null);
  const router = useRouter();
  const showRecipeAdditionalHealth =
    chData?.sc?.move_more_show_info === 1 ? true : false;
  const showAdditionalNote =
    chData?.sc?.move_more_show_map === 1 ? true : false;
  const attachmentFunct =
    chData?.sc?.move_more_show_website === 1 ? true : false;
  const [initialValues] = useState<any>({
    recipe_name: '',
    recipe_type: NULL,
    recipe_ingredients: '',
    recipe_direction: '',
    recipe_additional_notes: '',
    recipe_healthy: '',
    file: NULL,
    attachments: NULL,
  });
  const fieldDisable = chData?.challengeDetails?.challengeStatus !== 1;

  const validationSchema = Yup.object().shape({
    recipe_name: Yup.string().required(t('Recipe name is required')),
    recipe_type: Yup.object().required(t('Select recipe type')),
    recipe_ingredients: Yup.string().required(
      t('Recipe ingredients is required')
    ),
    recipe_direction: Yup.string().required(t('Recipe direction is required')),

    attachments:
      attachmentFunct === true
        ? Yup.mixed().required(t('Please upload a file'))
        : Yup.mixed().notRequired(),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        let data = new FormData();
        data.append('schedule_id', chData?.sc?.id);
        data.append('user_id', user?.id);
        data.append('org_id', user?.org_id);
        data.append('recipe_name', values.recipe_name);
        data.append('recipe_type', values.recipe_type?.id);
        data.append('recipe_ingredients', values.recipe_ingredients);
        data.append('recipe_direction', values.recipe_direction);
        data.append('recipe_additional_notes', values.recipe_additional_notes);
        data.append('recipe_healthy', values.recipe_healthy);
        data.append('recipe_image', values?.attachments?.file);
        data.append('added_source', '2');

        const formListResp: any = await addUpdateQuery(
          '/challenge/recipe/create',
          data
        );
        if (formListResp?.data?.success === 1) {
          successToast(formListResp?.data?.message);
          setLoading(false);
          formik.resetForm();
          refreshList();
          dispatch(
            fetchMyChallengeWidgetsList(getListQuery, {
              challenge_id: chData?.sc?.id,
              user_id: user?.id,
              org_id: user?.org_id,
              show_type: 2,
              call_from: 'main',
            })
          );
          router.replace(
            `/my-challenges/${chData?.challengeDetails?.challenge_id}?tab=1`
          );
        } else {
          errorToast(formListResp?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    setFile(NULL);
    formik.setFieldValue('file', NULL);
    formik.resetForm();
    setLoading(false);
  };

  return (
    <Form onSubmit={formik.handleSubmit}>
      <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Input
            formik={formik}
            disabled={fieldDisable}
            label='Name of Recipe'
            name='recipe_name'
            type='text'
            height='56px'
            required
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SelectBox
            formik={formik}
            disabled={fieldDisable}
            label='Recipe Type'
            name='recipe_type'
            required
            list={recipeTypeList}
            optionKey='label'
          />
        </Grid>
      </Grid>
      <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextFormatter
            formik={formik}
            disabled={fieldDisable}
            name={`recipe_ingredients`}
            value={formik?.values?.custom_desc}
            label='Ingredients'
            required
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <TextFormatter
            formik={formik}
            disabled={fieldDisable}
            name={`recipe_direction`}
            value={formik?.values?.custom_desc}
            label='Directions'
            required
          />
        </Grid>
      </Grid>
      <Grid size={{ xs: 12 }} mt={3}>
        <StyledDropZone
          required={attachmentFunct}
          formik={formik}
          disabled={fieldDisable}
          fileView={file}
          error={formik?.touched?.attachments && formik?.errors?.attachments}
          height={126}
          borderRadius={8}
          width={'100%'}
          uploadedFile={formik.values.attachments}
          name='attachments'
          isDragActive={true}
          uploadFile={(file: any) => formik.setFieldValue('attachments', file)}
          accept={['.png', '.jpg', '.jpeg', '.pdf', '.doc', '.docx', '.heic']}
          helperText={
            'Photo of Finished Recipe (do not include any text in photo), Upload Files JPG, JPEG, PNG, PDF, HEIC, DOCX, or DOC format. (Max. 5 MB)'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 5 MB and in the following formats: .jpg, .jpeg, .png, .heic, .pdf, .docx, .doc. The selected file is rejected'
          }
          errorMsg='Please try to upload a file smaller than 5 MB and in the following formats: .jpg, .jpeg, .png, .heic, .pdf, .docx, .doc. The selected file is rejected'
        />
      </Grid>
      <Grid container spacing={3} mt={3} columns={{ xs: 4, sm: 8, md: 12 }}>
        {showRecipeAdditionalHealth && (
          <Grid size={{ xs: 12, md: !showAdditionalNote ? 12 : 6 }}>
            <TextFormatter
              formik={formik}
              disabled={fieldDisable}
              name={`recipe_healthy`}
              value={formik?.values?.custom_desc}
              label='What Makes This Recipe Healthy'
            />
          </Grid>
        )}
        {showAdditionalNote && (
          <Grid size={{ xs: 12, md: !showRecipeAdditionalHealth ? 12 : 6 }}>
            <TextFormatter
              formik={formik}
              disabled={fieldDisable}
              name={`recipe_additional_notes`}
              value={formik?.values?.custom_desc}
              label='Additional Notes'
            />
          </Grid>
        )}
      </Grid>
      <FormControl sx={{ mt: 3, flexDirection: 'row', gap: 1.3 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          text='Submit'
          formik={formik}
          disabled={fieldDisable}
          effect='progress'
          width={119}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          text={'Cancel'}
          disabled={fieldDisable}
        />
      </FormControl>
    </Form>
  );
};

export default RecipeChallengeForm;
