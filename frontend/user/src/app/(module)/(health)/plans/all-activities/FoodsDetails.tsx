// React
import React, { useState } from 'react';

// Third-party Libraries
import { useFormik } from 'formik';
import * as Yup from 'yup';

// MUI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Helpers and Utils
import { getDateFormat } from '@common/helpers/date';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { nutritionMealTime } from '@common/mocks/defaults';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// Components
import Button from '@/components/Button';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';

// Styles
import { Form } from '@/styles/common';

const FoodsDetails = ({ ActName, getplans }: any) => {
  const { getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [foodList, setFoodList] = useState([]);
  const [foolListloading, setfoolListloading] = useState(false);
  const [unitsList, setUnitsList] = useState([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const { t } = useTranslation();

  const validationSchema = Yup.object({
    foodLogName: Yup.object().required('Select Food Item'),
    foodLogQty: Yup.string().required('Select Quantity'),
    foodLogUnit: Yup.object().required('Select Unit Size'),
    mealLogName: Yup.object().required('Select Meal Time'),
  });

  const formik = useFormik({
    initialValues: {
      foodLogName: NULL,
      foodLogQty: NULL,
      foodLogUnit: NULL,
      mealLogName: NULL,
    },

    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createFoodFeed: any = await getListQuery(
          '/tracker/food-feeds/create',
          {
            foodId: values?.foodLogName?.NDB_No,
            name: values?.foodLogName?.Long_Desc,
            mealTypeId: values?.mealLogName?.id,
            amount: values?.foodLogQty,
            foodUnit: values?.foodLogUnit?.Msre_Desc,
            logDate: getDateFormat(new Date(), 'YYYY-MM-DD'),
            activityTypeId: 6,
            activityType: 'Food Tracker',
            user_id: user?.id,
            type: 'plan',
          }
        );
        if (createFoodFeed?.data?.success == 1) {
          successToast(createFoodFeed?.data?.message);
          formik.resetForm();
          getplans();
          setFoodList([]);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const foodName = async (value: any) => {
    try {
      if (value.length >= 3) {
        setfoolListloading(true);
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
          setfoolListloading(false);
          setFoodList(NutritionFoodList?.data?.data?.list);
        } else {
          setfoolListloading(false);
          errotToast(NutritionFoodList?.data?.message);
        }
      }
    } catch (error) {
      setfoolListloading(false);
      return serverErrorToast(error);
    }
  };

  const selectedFoodUnit = async (value: any) => {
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
    }
  };

  const handleCancel = () => {
    formik.resetForm();
    formik?.values?.foodLogName === '';
    setFoodList([]);
    setLoading(false);
  };
  return (
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Box flexGrow={1}>
          <Grid container spacing={{ xs: 2, sm: 2, md: 2 }}>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <SelectBox
                list={foodList || []}
                loading={foolListloading}
                formik={formik}
                name='foodLogName'
                label='What did you eat?'
                inputOnChange={foodName}
                onChange={(value: any) => selectedFoodUnit(value) || NULL}
                optionKey='Long_Desc'
                mb={'0'}
                height={56}
                size={14}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
              <Input
                formik={formik}
                name='foodLogQty'
                label='Amount'
                type='number'
                minValue={0}
                height={56}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6 }}>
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
            </Grid>
            {formik.values.foodLogName != NULL && (
              <Grid size={{ xs: 12, sm: 12, md: 6 }}>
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
              </Grid>
            )}
          </Grid>
        </Box>
        <Box mt={3} flexGrow={1} gap={2} display={'flex'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Log'
            formik={formik}
            effect='progress'
            width={57}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={79}
            text={'Cancel'}
          />
        </Box>
      </Form>
    </div>
  );
};

export default FoodsDetails;
