import React, { Fragment, useEffect, useState } from 'react';
import Typography from '@mui/material/Typography';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input/index';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import _round from 'lodash/round';

import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  UnitListing,
} from '@common/constants/defaults';

import { useApiQueries } from '@/api';

import _size from 'lodash/size';
import TextFieldStyled from '@/components/DatePicker';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';

const WaterLog = ({ selectedData, waterConsume, refreshData }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const [dataCalculation, setDataCalculation] = useState(0);
  const [unit, setUnit] = useState('fl oz');

  const validationSchema = Yup.object({
    logWaterAmount: Yup.number().required(t('Please Enter Quantity')),
    waterLogUnit: Yup.object().required(t('Select Unit Size')),
  });

  const formik = useFormik({
    initialValues: {
      logWaterAmount: NULL,
      waterLogUnit: NULL,
      logDate: moment(),
    },
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createWaterLog: any = await addUpdateQuery(
          'tracker/food-feeds/create',
          {
            name: 'Water',
            amount: values?.logWaterAmount,
            foodUnit: values?.waterLogUnit.id,
            logDate: values?.logDate
              ? moment(values?.logDate).format('YYYY-MM-DD')
              : moment().format('YYYY-MM-DD'),
            activityTypeId: 10,
            activityType: 'water',
            user_id: user?.id,
            org_id: user?.org_id,
            water: values?.logWaterAmount,
          }
        );
        if (createWaterLog?.data?.success == 1) {
          refreshData();
          successToast(createWaterLog?.data?.message);
          formik.resetForm();
          setLoading(false);
        } else {
          setLoading(false);
          return errotToast(
            createWaterLog?.data?.message || 'Something went wrong'
          );
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
  };

  const updateCalculation = (amount: number, unitType: string) => {
    switch (unitType) {
      case 'cup':
        setDataCalculation(amount * 8);
        setUnit('cup');
        break;
      case 'ml':
        setDataCalculation(amount * 0.033814);
        setUnit('ml');
        break;
      default:
        setDataCalculation(amount);
        setUnit('fl oz');
    }
  };

  useEffect(() => {
    if (formik.values?.logWaterAmount && formik.values?.waterLogUnit?.type) {
      updateCalculation(
        formik.values.logWaterAmount,
        formik.values.waterLogUnit.type
      );
    }
  }, [formik.values.logWaterAmount, formik.values.waterLogUnit]);

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      noValidate
      gap={{ xs: 1.5, md: 2 }}
      height={{ xs: '100%', md: '350px' }}
      mt={{ xs: 2, md: 3 }}
    >
      <Input
        formik={formik}
        name='logWaterAmount'
        label='Quantity'
        type='number'
        required={true}
        height={56}
      />
      <SelectBox
        mb='0'
        formik={formik}
        name='waterLogUnit'
        label='Unit Size'
        optionKey='type'
        required={true}
        disableClearable={true}
        onChange={(e: any) => {
          formik.setFieldValue('waterLogUnit', e);
          if (_size(e) > 0) {
            updateCalculation(formik.values?.logWaterAmount, e?.type);
          } else {
            setDataCalculation(0);
            setUnit('fl oz');
          }
        }}
        size={14}
        height={56}
        list={UnitListing}
      />
      <TextFieldStyled
        formik={formik}
        name='logDate'
        disableFuture={true}
        type='date'
      />
      {formik.values?.logWaterAmount && formik.values?.waterLogUnit && (
        <Fragment>
          <Typography
            variant='body2'
            color='var(--primary-button-background-color)'
          >
            {formik.values?.logWaterAmount} {t(unit)}{' '}
            {t('of water consumed today')}
          </Typography>
          <Typography
            variant='body2'
            color='var(--primary-button-background-color)'
          >
            {formik.values?.logWaterAmount} {t(unit)} ={' '}
            {_round(dataCalculation, 2)} {t('fl oz')}
          </Typography>
        </Fragment>
      )}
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

export default WaterLog;
