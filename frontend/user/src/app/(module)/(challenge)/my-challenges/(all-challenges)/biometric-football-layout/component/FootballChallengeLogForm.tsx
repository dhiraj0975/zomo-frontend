'use client';

import React, { Fragment, useState } from 'react';
import TextFieldStyled from '@/components/DatePicker';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import { Form } from '@/styles/common';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { useApiQueries } from '@/api';
import { getDateFormat, setDatePickerFormat } from '@common/helpers/date';
import useAuth from '@/contexts/useAuth';
import * as Yup from 'yup';
import moment from 'moment';

const FootballChallengeLogForm = ({
  data,
  fetchTableData,
  refreshChallengeData,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const initialValues = {
    Lbs: '',
    log_date: moment(),
  };
  const { user } = useAuth();

  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const formik = useFormik({
    initialValues,
    validationSchema: Yup.object().shape({
      Lbs: Yup.number()
        .min(0, t('Weight range is between 0 to 999.'))
        .max(999, t('Weight range is between 0 to 999.'))
        .required(t('Enter weight in lbs')),
    }),
    onSubmit: async (values: any) => {
      try {
        setLoading(true);
        const createWaterLog: any = await addUpdateQuery(
          'challenge/bio-weight/create',
          {
            user_id: user?.id,
            org_id: user?.org_id,
            added_date:
              getDateFormat(values.log_date, 'YYYY-MM-DD') +
                ' ' +
                moment().format('HH:mm:ss') || NULL,
            weight: values?.Lbs,
            schedule_id: data?.sc?.id,
            schedule_join_id: data?.id,
          }
        );
        if (createWaterLog?.data?.success == 1) {
          successToast(createWaterLog?.data?.message);
          fetchTableData();
          refreshChallengeData();
          formik.resetForm();
          setLoading(false);
        } else {
          errotToast(createWaterLog?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
      }
    },
  });
  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
  };
  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit}>
        <Stack direction='row' mb={3}>
          <Stack pt={2} pb={2} alignItems='center' justifyContent='center'>
            <Typography variant='h1' fontWeight={600} mb={1}>
              {data?.data?.lastweight || 0} {t('Lbs')}
            </Typography>
            <Typography variant='body2' fontWeight={600}>
              {t('TODAY')}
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

          <Stack pt={2} pb={2} justifyContent='center'>
            <Typography
              fontWeight={700}
              mb={1}
              color='var(--placeholder-text-color)'
            >
              {data?.data?.weightdiff || 0} {t('lbs')}
            </Typography>
            <Typography fontWeight={500} color='var(--placeholder-text-color)'>
              {t('Since last updated')}
            </Typography>
          </Stack>
        </Stack>
        <Grid container columns={{ xs: 4, sm: 8, md: 12 }} spacing={2}>
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              label='Select Date'
              disableFuture={true}
              name='log_date'
              minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
              formik={formik}
              disabled={fieldDisable}
              disableClearable
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight={500} mb={'14px'}>
              {t('Weight')}
            </Typography>
            <Input
              formik={formik}
              disabled={fieldDisable}
              name='Lbs'
              type='number'
              placeHolder='Lbs'
              height={56}
            />
          </Grid>
        </Grid>
        <Box mt={3} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Add Log'
            formik={formik}
            disabled={fieldDisable}
            effect='progress'
            width={57}
            mr={10}
          />
          <Button
            className='outline-primary'
            onClick={handleCancel}
            width={79}
            text={'Clear'}
            disabled={fieldDisable}
          />
        </Box>
      </Form>
    </Fragment>
  );
};

export default FootballChallengeLogForm;
