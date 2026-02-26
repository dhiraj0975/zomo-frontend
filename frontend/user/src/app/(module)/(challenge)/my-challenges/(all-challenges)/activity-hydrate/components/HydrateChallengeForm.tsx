'use client';

// React and State Management
import { useState } from 'react';
import { useFormik } from 'formik';

// Components
import Button from '@/components/Button';
import TextFieldStyled from '@/components/DatePicker';
import Input from '@/components/Input/index';

// Material-UI
import Box from '@mui/material/Box';
import _round from 'lodash/round';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';

// Validation
import * as Yup from 'yup';
import _find from 'lodash/find';

// Styles
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const HydrateChallengeForm = ({ data, refreshList, fetchTableData }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const initialValues = {
    water_log_date: moment(),
    logWaterAmount: NULL,
  };

  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object({
      logWaterAmount: Yup.number().required('Enter Water In Oz'),
    }),
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createWaterLog: any = await addUpdateQuery(
          'tracker/food-feeds/create',
          {
            name: 'Water',
            amount: values?.logWaterAmount,
            foodUnit: 'oz',
            logDate:
              getDateFormat(values?.water_log_date, 'YYYY-MM-DD') || NULL,
            activityTypeId: 10,
            activityType: 'water',
            user_id: user?.id,
            org_id: user?.org_id,
            water: values?.logWaterAmount,
          }
        );
        if (createWaterLog?.data?.success == 1) {
          refreshList();
          fetchTableData();
          successToast(createWaterLog?.data?.message);
          formik.resetForm();
          setLoading(false);
        } else {
          setLoading(false);
          errorToast('Failed to Add Water Log');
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

  return (
    <div>
      <Stack direction='row' mb={3}>
        <Stack p={2} alignItems='flex-start' justifyContent='center'>
          <Typography variant='body2' fontWeight={600}>
            {t('Today')}
          </Typography>
          <Typography
            variant='h1'
            fontSize={'1.2rem'}
            color='var(--theme-color)'
            fontWeight={600}
            mt={1}
          >
            {data?.data?.todaywaterlog} {t('Oz')}
          </Typography>
        </Stack>
        <Divider
          orientation='vertical'
          flexItem
          sx={{
            borderColor: 'var(--body-text-color)',
            margin: '0 24px',
          }}
        />

        <Stack pt={2} pb={2} alignItems='left' justifyContent='center'>
          <Typography variant='body1' fontWeight={600}>
            {t(`Goal of Water Consumed Per Day`)}
          </Typography>
          <Typography
            fontSize={'1.5rem'}
            fontWeight={600}
            color='var(--theme-color)'
          >
            {data?.data?.perdaylogrequired} {t('Oz')}
          </Typography>
        </Stack>
      </Stack>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <TextFieldStyled
          label='Select Date'
          disableFuture={true}
          minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
          name='water_log_date'
          formik={formik}
          disabled={fieldDisable}
        />
        <Input
          placeHolder='Oz'
          name='logWaterAmount'
          type='number'
          formik={formik}
          disabled={fieldDisable}
        />
        <Box mt={1}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Add Log'
            formik={formik}
            effect='progress'
            width={90}
            mr={10}
            disabled={fieldDisable}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={70}
            text='Clear'
            disabled={fieldDisable}
          />
        </Box>
      </Stack>
    </div>
  );
};

export default HydrateChallengeForm;
