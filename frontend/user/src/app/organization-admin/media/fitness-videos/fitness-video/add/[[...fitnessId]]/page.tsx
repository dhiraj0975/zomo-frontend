'use client';

import Input from '@/components/Input';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import * as Yup from 'yup';
import TextFormatter from '@/components/TextFormatter';
import SelectBox from '@/components/SelectBox';
import StyledDropZone from '@/components/DropZone';
import {
  AddUpdateFitness,
  getFitnessList,
  getSingleFitness,
} from '@/redux/actions/oragnizationActions/Media';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import _size from 'lodash/size';
import PageContainer from '@/components/Container/pageContainer';
import { useParams, useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import {
  addHttpURL,
  getMultipleSelectBoxIds,
  getUpdatedFields,
} from '@common/helpers/defaults';
import Grid from '@mui/material/Grid';
import FocusError from '@/components/FocusError';
import ControlledCheckbox from '@/components/CheckBox';
import _isEmpty from 'lodash/isEmpty';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddFitnessVideos = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { fitnessId } = useParams<any>();
  const router = useRouter();
  const editId = _size(fitnessId) > 0 ? parseInt(fitnessId[0]) : null;
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [initialValues, setInitialValues] = useState<any>({
    name: EMPTY_STRING,
    image_thumb: NULL,
    v_link: EMPTY_STRING,
    category: EMPTY_ARRAY,
    focus: EMPTY_ARRAY,
    equipment: EMPTY_ARRAY,
    series: EMPTY_ARRAY,
    instructors: EMPTY_ARRAY,
    difficulty_id: NULL,
    duration: EMPTY_STRING,
    duration_id: NULL,
    calories: EMPTY_STRING,
    provider_name: EMPTY_STRING,
    description: EMPTY_STRING,
    all_categories: 0,
    all_focus: 0,
    all_equipment: 0,
    all_series: 0,
    all_instructors: 0,
  });

  const [categoriesListLoading, setCategoriesListLoading] = useState(false);
  const [categoriesList, setCategoriesList] = useState<any>([]);
  const [focusListLoading, setFocusListLoading] = useState(false);
  const [focusList, setFocusList] = useState<any>([]);
  const [equipmentListLoading, setEquipmentListLoading] = useState(false);
  const [equipmentList, setEquipmentList] = useState<any>([]);
  const [seriesListLoading, setSeriesListLoading] = useState(false);
  const [seriesList, setSeriesList] = useState<any>([]);
  const [instructorsListLoading, setInstructorsListLoading] = useState(false);
  const [instructorsList, setInstructorsList] = useState<any>([]);
  const [difficultyListLoading, setDifficultyListLoading] = useState(false);
  const [difficultyList, setDifficultyList] = useState<any>([]);
  const [durationListLoading, setDurationListLoading] = useState(false);
  const [durationList, setDurationList] = useState<any>([]);

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const addCustomFieldSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    image_thumb: Yup.mixed().required('Image is required'),
    v_link: Yup.string().required('Video Link is required'),
    category: Yup.array().when('all_categories', (condition, schema) =>
      !condition[0]
        ? schema.min(
            1,
            'Please select at least one category or select all categories.'
          )
        : schema.notRequired()
    ),
    focus: Yup.array().when('all_focus', (condition, schema) =>
      !condition[0]
        ? schema.min(1, 'Please select at least one focus or select all focus.')
        : schema.notRequired()
    ),
    equipment: Yup.array().when('all_equipment', (condition, schema) =>
      !condition[0]
        ? schema.min(
            1,
            'Please select at least one equipment or select all equipment.'
          )
        : schema.notRequired()
    ),
    series: Yup.array().when('all_series', (condition, schema) =>
      !condition[0]
        ? schema.min(
            1,
            'Please select at least one series or select all series.'
          )
        : schema.notRequired()
    ),
    instructors: Yup.array().when('all_instructors', (condition, schema) =>
      !condition[0]
        ? schema.min(
            1,
            'Please select at least one instructors or select all instructors.'
          )
        : schema.notRequired()
    ),
    difficulty_id: Yup.mixed().required('Difficulty is required'),
    duration_id: Yup.mixed().required('Duration is required'),
  });

  const formik = useFormik({
    initialValues,

    enableReinitialize: true,
    onSubmit: (values) => {
      handleFitnessVideoSubmit(values);
    },
    validationSchema: addCustomFieldSchema,
  });

  const handleFitnessVideoSubmit = async (values: any) => {
    const updatedValues = getUpdatedFields(initialValues, values);
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', editId.toString());
    }
    formData.append('org_id', user.org_id);
    updatedValues.name && formData.append('name', updatedValues.name);
    formData.append('v_link', values.v_link);
    formData.append(
      'category_ids',
      values.all_categories === 1
        ? EMPTY_STRING
        : getMultipleSelectBoxIds(values.category) || EMPTY_STRING
    );
    formData.append(
      'focus_ids',
      values.all_focus === 1
        ? EMPTY_STRING
        : getMultipleSelectBoxIds(values.focus) || EMPTY_STRING
    );
    formData.append(
      'equipment_ids',
      values.all_equipment === 1
        ? EMPTY_STRING
        : getMultipleSelectBoxIds(values.equipment) || EMPTY_STRING
    );
    formData.append(
      'series_ids',
      values.all_series === 1
        ? EMPTY_STRING
        : getMultipleSelectBoxIds(values.series) || EMPTY_STRING
    );
    formData.append(
      'instructors_ids',
      values.all_instructors === 1
        ? EMPTY_STRING
        : getMultipleSelectBoxIds(values.instructors) || EMPTY_STRING
    );
    formData.append('difficulty_id', values.difficulty_id?.id);
    formData.append('duration', values.duration);
    formData.append('duration_id', values.duration_id?.id);
    formData.append('calories', values.calories);
    formData.append('provider_name', values.provider_name);
    formData.append('description', values.description);
    if (values.image_thumb?.file) {
      formData.append('image_thumb', values.image_thumb?.file || UNDEFINED);
    }

    const res = await AddUpdateFitness(
      addUpdateQuery,
      formData,
      'videos',
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.FITNESS_VIDEO);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultData = async (editId: number) => {
    setLoading(true);
    const res = await getSingleFitness(
      getOneQuery,
      { id: editId, org_id: user?.org_id },
      'videos'
    );
    if (res?.success === 1) {
      setInitialValues({
        name: res?.data?.name,
        image_thumb: res?.data?.image_thumb
          ? {
              file: null,
              fileView: res?.data?.image_thumb,
            }
          : NULL,
        v_link: res?.data?.v_link,
        category: _filter(res?.data?.fvc, (item) => item) || EMPTY_ARRAY,
        focus: _filter(res?.data.fvf, (item) => item) || EMPTY_ARRAY,
        equipment: _filter(res?.data.fve, (item) => item) || EMPTY_ARRAY,
        series: _filter(res?.data.fvs, (item) => item) || EMPTY_ARRAY,
        instructors: _filter(res?.data.fvi, (item) => item) || EMPTY_ARRAY,
        difficulty_id: res?.data?.dificulty,
        duration: res?.data?.duration,
        duration_id: res?.data?.duration_range,
        calories: res?.data.calories,
        provider_name: res?.data.provider_name,
        description: res?.data.description,
        all_categories: _isEmpty(res?.data.fvc) ? 1 : 0,
        all_focus: _isEmpty(res?.data.fvf) ? 1 : 0,
        all_equipment: _isEmpty(res?.data.fve) ? 1 : 0,
        all_series: _isEmpty(res?.data.fvs) ? 1 : 0,
        all_instructors: _isEmpty(res?.data.fvi) ? 1 : 0,
      });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getCategoriesList = async () => {
    setCategoriesListLoading(true);
    const res = await getFitnessList(
      getListQuery,
      { org_id: user.org_id, status: 1 },
      'category'
    );
    if (res?.success === 1) {
      setCategoriesList(
        _map(res?.data.category, (item: any, key: any) => ({
          id: parseInt(key),
          name: item,
        }))
      );
      setFocusList(
        _map(res?.data.focus, (item: any, key: any) => ({
          id: parseInt(key),
          name: item,
        }))
      );
      setEquipmentList(
        _map(res?.data.equipment, (item: any, key: any) => ({
          id: parseInt(key),
          name: item,
        }))
      );
    } else {
      serverErrorToast(res);
    }
    setCategoriesListLoading(false);
  };

  const getSeriesList = async () => {
    setSeriesListLoading(true);
    const res = await getFitnessList(
      getListQuery,
      { org_id: user.org_id, status: 1 },
      'series'
    );
    if (res?.success === 1) {
      setSeriesList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setSeriesListLoading(false);
  };

  const getInstructorList = async () => {
    setInstructorsListLoading(true);
    const res = await getFitnessList(
      getListQuery,
      { org_id: user.org_id, status: 1 },
      'instructor'
    );
    if (res?.success === 1) {
      setInstructorsList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setInstructorsListLoading(false);
  };

  const getDifficultyList = async () => {
    setDifficultyListLoading(true);
    const res = await getFitnessList(
      getListQuery,
      { org_id: user.org_id, status: 1 },
      'difficulty'
    );
    if (res?.success === 1) {
      setDifficultyList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDifficultyListLoading(false);
  };

  const getDurationList = async () => {
    setDurationListLoading(true);
    const res = await getFitnessList(
      getListQuery,
      { org_id: user.org_id, status: 1 },
      'duration-range'
    );
    if (res?.success === 1) {
      setDurationList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setDurationListLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Media'
      pageTitle='Add Fitness Video'
      plugin='Media'
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <FocusError formik={formik} />
        <Input formik={formik} name='name' label={'Name'} required />
        <StyledDropZone
          width={'auto'}
          helperText={'PNG, JPG or JPEG (max. 2MB)'}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          uploadedFile={formik.values.image_thumb}
          uploadFile={(file: any) => formik.setFieldValue('image_thumb', file)}
          errorMsg={
            'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
          isDragActive={true}
          error={
            _size(formik.touched) && formik.errors
              ? formik.errors.image_thumb
              : NULL
          }
          label={'Select Image'}
          required
        />
        <Input
          formik={formik}
          name='v_link'
          label={'Video Link'}
          onBlur={() => {
            formik.setFieldValue(`v_link`, addHttpURL(formik?.values?.v_link));
          }}
          required
        />

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <ControlledCheckbox
              formik={formik}
              name='all_categories'
              label='Select All Categories'
              tooltip={false}
            />
            {formik.values.all_categories !== 1 && (
              <SelectBox
                placeholder='All Categories'
                loading={categoriesListLoading}
                list={categoriesList}
                onDropdownOpen={getCategoriesList}
                formik={formik}
                name={`category`}
                value={formik?.values?.category}
                fieldTouched={!_isEmpty(formik.touched)}
                fieldError={formik.errors.category}
                label='Select Categories'
                optionKey='name'
                mb={'0'}
                multiple
                required
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <ControlledCheckbox
              formik={formik}
              name='all_focus'
              label='Select All Focus'
              tooltip={false}
            />
            {formik.values.all_focus !== 1 && (
              <SelectBox
                placeholder='All Focus'
                loading={focusListLoading}
                list={focusList}
                onDropdownOpen={getCategoriesList}
                formik={formik}
                name={`focus`}
                value={formik?.values?.focus}
                fieldTouched={!_isEmpty(formik.touched)}
                fieldError={formik.errors.focus}
                label='Select Focus'
                optionKey='name'
                mb={'0'}
                multiple
                required
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <ControlledCheckbox
              formik={formik}
              name='all_equipment'
              label='Select All Equipment'
              tooltip={false}
            />
            {formik.values.all_equipment !== 1 && (
              <SelectBox
                placeholder='All Equipment'
                loading={equipmentListLoading}
                list={equipmentList}
                onDropdownOpen={getCategoriesList}
                formik={formik}
                name={`equipment`}
                value={formik?.values?.equipment}
                fieldTouched={!_isEmpty(formik.touched)}
                fieldError={formik.errors.equipment}
                label='Select Equipment'
                optionKey='name'
                mb={'0'}
                multiple
                required
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <ControlledCheckbox
              formik={formik}
              name='all_series'
              label='Select All Series'
              tooltip={false}
            />
            {formik.values.all_series !== 1 && (
              <SelectBox
                placeholder='All Series'
                loading={seriesListLoading}
                list={seriesList}
                onDropdownOpen={getSeriesList}
                formik={formik}
                name={`series`}
                value={formik?.values?.series}
                fieldTouched={!_isEmpty(formik.touched)}
                fieldError={formik.errors.series}
                label='Select Series'
                optionKey='name'
                mb={'0'}
                multiple
                required
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <ControlledCheckbox
              formik={formik}
              name='all_instructors'
              label='Select All Instructors'
              tooltip={false}
            />
            {formik.values.all_instructors !== 1 && (
              <SelectBox
                placeholder='All Instructors'
                loading={instructorsListLoading}
                list={instructorsList}
                onDropdownOpen={getInstructorList}
                formik={formik}
                name={`instructors`}
                value={formik?.values?.instructors}
                fieldTouched={!_isEmpty(formik.touched)}
                fieldError={formik.errors.instructors}
                label='Select Instructors'
                optionKey='full_name'
                mb={'0'}
                multiple
                required
              />
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <SelectBox
              loading={difficultyListLoading}
              list={difficultyList}
              onDropdownOpen={getDifficultyList}
              formik={formik}
              name={`difficulty_id`}
              value={formik?.values?.difficulty_id}
              label='Select Difficulty'
              optionKey='name'
              mb={'0'}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Input
              formik={formik}
              type='number'
              name='duration'
              label={'Duration'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <SelectBox
              loading={durationListLoading}
              list={durationList}
              onDropdownOpen={getDurationList}
              formik={formik}
              name={`duration_id`}
              value={formik?.values?.duration_id}
              label='Select Duration Type'
              optionKey='name'
              mb={'0'}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Input
              formik={formik}
              type='number'
              name='calories'
              label={'Calories'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Input
              formik={formik}
              name='provider_name'
              label={'Provider Name'}
            />
          </Grid>
        </Grid>

        <TextFormatter
          formik={formik}
          name={`description`}
          value={formik?.values?.description}
          placeholder='Description'
          label='Description'
        />

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={
              loading ||
              categoriesListLoading ||
              focusListLoading ||
              equipmentListLoading ||
              seriesListLoading ||
              instructorsListLoading ||
              difficultyListLoading ||
              durationListLoading
            }
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
          />
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => router.push(ORG_ROUTE.FITNESS_VIDEO)}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddFitnessVideos, modulesAccess.media);
