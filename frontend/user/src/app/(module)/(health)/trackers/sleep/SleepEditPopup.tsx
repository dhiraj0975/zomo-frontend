'use client';

import { Form } from '@/styles/common';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  DATE_FORMATE,
  NULL,
  SLEEP_TIME_HR,
  TIME_MIN,
} from '@common/constants/defaults';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';
import { useSearchParams } from 'next/navigation';
import moment from 'moment';
import { getDateFormat } from '@common/helpers/date';

const SleepEditPopup = ({ data, onClose, refreshList }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const searchParams = useSearchParams();
  const DateParam = searchParams.get('filterDate');
  const FilterDate = DateParam ? moment(DateParam) : moment();
  const { user } = useAuth();
  const successToast = useErrorToast('success');
  const errotToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    hr: Yup.object().required('Required'),
    min: Yup.object().required('Required'),
  });

  const formik = useFormik({
    initialValues: {
      hr: NULL,
      min: NULL,
      logDate: NULL,
    },
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      if (values?.hr?.id === '0' && values?.min?.id === '0') {
        errotToast('Please select hours or minutes');
        setLoading(false);
        return;
      }
      try {
        const createFoodFeed: any = await addUpdateQuery(
          'tracker/food-feeds/update',
          {
            id: data?.id,
            collectionDate: getDateFormat(
              data?.collectionDate_copy,
              DATE_FORMATE.YYYY_MM_DD
            ),
            name: 'Sleep',
            user_id: user?.id,
            org_id: user?.org_id,
            water: values.hr?.id,
            foodUnit: 'bad',
            amount: values.min?.id,
          },
          'put'
        );
        if (createFoodFeed?.data?.success === 1) {
          successToast(createFoodFeed?.data?.message);
          formik.resetForm();
          setLoading(false);
          if (!DateParam) {
            refreshList();
          } else {
            refreshList(DateParam);
          }
          onClose();
        }
        setLoading(false);
      } catch (error) {
        serverErrorToast(error);
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (data) {
      formik.setValues({
        ...data,
        hr: SLEEP_TIME_HR.find((item: any) => item.id == data.water),
        min: TIME_MIN.find((item: any) => item.id == data.amount),
      });
    }
  }, [data]);

  const handleCancel = () => {
    onClose();
  };

  return (
    <div>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid size={{ xs: 12 }}>
          <div>
            <SelectBox
              mb='0'
              formik={formik}
              name='hr'
              label='Hours'
              optionKey='type'
              disableClearable={true}
              size={14}
              required
              height={56}
              list={SLEEP_TIME_HR}
            />
          </div>
        </Grid>
        <Grid pt={2}>
          <Grid size={{ xs: 12 }}>
            <div>
              <SelectBox
                mb='0'
                formik={formik}
                name='min'
                label='Minutes'
                optionKey='type'
                disableClearable={true}
                size={14}
                height={56}
                required
                list={TIME_MIN}
              />
            </div>
          </Grid>
        </Grid>
        <Box mt={4} sx={{ flexGrow: 1 }}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Update Log'
            width={57}
            mr={10}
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

export default SleepEditPopup;
