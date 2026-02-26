'use client';
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { nutritionMealTime } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { getDateFormat } from '@common/helpers/date';
import _find from 'lodash/find';
import _size from 'lodash/size';
import TextFieldStyled from '@/components/DatePicker';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';

export const FoodlogForm = ({ refresh }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const { t } = useTranslation();

  const [loading, setLoading] = React.useState(false);
  const [foodList, setFoodList] = useState([]);
  const [unitsList, setUnitsList] = useState([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [foolListingloading, setFoodListingLoading] = useState(false);

  const validationSchema = Yup.object({
    foodLogName: Yup.object().required(t('Select Food Item')),
    foodLogQty: Yup.string().required(t('Please Enter Quantity')),
    foodLogUnit: Yup.object().required(t('Select Unit Size')),
    mealLogName: Yup.object().required(t('Select Meal Time')),
  });

  const formik = useFormik({
    initialValues: {
      foodLogName: NULL,
      foodLogQty: NULL,
      foodLogUnit: NULL,
      mealLogName: NULL,
      logDate: moment(),
    },

    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createFoodFeed: any = await getListQuery(
          'tracker/food-feeds/create',
          {
            foodId: values?.foodLogName?.NDB_No,
            name: values?.foodLogName?.Long_Desc,
            mealTypeId: values?.mealLogName?.id,
            amount: values?.foodLogQty,
            foodUnit: values?.foodLogUnit?.Msre_Desc,
            logDate: getDateFormat(values?.logDate, 'YYYY-MM-DD') || NULL,
            activityTypeId: 6,
            activityType: 'Food Tracker',
            user_id: user?.id,
          }
        );
        if (createFoodFeed?.data?.success == 1) {
          refresh();
          successToast(createFoodFeed?.data?.message);
          formik.resetForm();
          setFoodList([]);
          setLoading(false);
        }
      } catch (error) {
        return serverErrorToast(error);
      }
    },
  });

  const foodName = async (value: any) => {
    if (_size(value) === 0 || value === NULL) return;
    try {
      setFoodListingLoading(true);
      const NutritionFoodList: any = await getListQuery(
        'tracker/food-data/paginate',
        {
          page: 1,
          limit: 10,
          order_by: 'food.NDB_No',
          search_str: value,
        }
      );
      if (NutritionFoodList?.data?.success == 1) {
        setFoodListingLoading(false);
        setFoodList(NutritionFoodList?.data?.data?.list);
      } else {
        setFoodListingLoading(false);
        errotToast('Error in Food Finding');
      }
    } catch (error) {
      setFoodListingLoading(false);
      return serverErrorToast(error);
    }
  };

  const selectedFoodUnit = async (value: any) => {
    if (_size(value) === 0 || value === NULL) return;
    formik.setFieldValue('foodLogUnit', NULL);
    if (value?.NDB_No) {
      try {
        const nutritionLunitList: any = await getListQuery(
          'tracker/food-weight/paginate',
          {
            NDB_No: value?.NDB_No,
          }
        );
        if (nutritionLunitList?.data?.success == 1) {
          setUnitsList(nutritionLunitList?.data?.data?.list);
        }
      } catch (error) {
        return serverErrorToast(error);
      }
    } else {
      formik.setFieldValue('foodLogUnit', NULL);
      setFoodList([]);
    }
  };

  const handleCancel = () => {
    formik.resetForm();
    formik?.values?.foodLogName === '';
    setFoodList([]);
    setLoading(false);
  };
  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      noValidate
      gap={{ xs: 1.5, md: 2 }}
      height={'100%'}
      mt={{ xs: 2, md: 3 }}
    >
      <SelectBox
        mb='0'
        formik={formik}
        name='foodLogName'
        label='What did you eat?'
        list={foodList}
        optionKey='Long_Desc'
        inputOnChange={foodName}
        onChange={(value: any) => selectedFoodUnit(value) || NULL}
        size={14}
        loading={foolListingloading}
        height={56}
        reWrite
      />
      <Input
        formik={formik}
        name='foodLogQty'
        label='Quantity'
        type='number'
        height={56}
      />
      <SelectBox
        mb='0'
        formik={formik}
        name='mealLogName'
        label='Choose Meal Time'
        optionKey='title'
        disableClearable={true}
        size={14}
        height={56}
        list={nutritionMealTime}
      />
      {formik.values.foodLogName != NULL && (
        <SelectBox
          mb='0'
          formik={formik}
          name='foodLogUnit'
          label='Unit Size'
          optionKey='Msre_Desc_trans'
          disableClearable={true}
          size={14}
          height={56}
          list={unitsList}
        />
      )}
      <TextFieldStyled
        formik={formik}
        name='logDate'
        disableFuture={true}
        type='date'
        placeHolder='Date'
      />
      <Box mt={1} sx={{ flexGrow: 1 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Log'
          formik={formik}
          effect='progress'
          width={57}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          width={79}
          text={'Clear'}
        />
      </Box>
    </Stack>
  );
};

const FoodLog = ({
  selectedData,
  fetchFoodFeedData,
  refreshGaphData,
  getLoading,
  foolListloading,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const [open, setOpen] = React.useState(false);
  const [editItem, setEditItem] = useState<any>({});
  const { user } = useAuth();

  const formik = useFormik({
    initialValues: {
      foodLogQty: NULL,
      foodLogUnit: NULL,
      mealLogName: NULL,
    },
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const updateFoodFeed: any = await addUpdateQuery(
          '/tracker/food-feeds/update',
          {
            username: values?.NewUsername,
            id: editItem?.id,
            foodUnit: values?.foodLogUnit?.Msre_Desc,
            mealTypeId: values?.mealLogName?.id,
            amount: values?.foodLogQty,
            user_id: user?.id,
            org_id: user?.org_id,
          },
          'put'
        );
        if (updateFoodFeed?.data?.success == 1) {
          successToast(updateFoodFeed?.data?.message);
          formik.resetForm();
          setOpen(false);
          setLoading(false);
          refreshGaphData();
        }
      } catch (error) {
        return serverErrorToast(error);
      }
    },
  });

  return (
    <FoodlogForm
      refresh={() => {
        fetchFoodFeedData(), refreshGaphData();
      }}
      selectedData={selectedData}
      foolListloading={foolListloading}
    />
  );
};

export default FoodLog;
