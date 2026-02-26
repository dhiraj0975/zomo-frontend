'use client';

// Libraries
import React, { Fragment, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Common Components
import ViewMore from '@/components/ViewMore';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import TextFieldStyled from '@/components/DatePicker';

// Styles
import { Form } from '@/styles/common';

// Utils
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { setDatePickerFormat } from '@common/helpers/date';

const OlympicForm = ({ data, handleChange, refreshList }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const [selectedDesc, setSelectedDesc] = useState<any>('');
  const { user } = useAuth();
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;

  const initialValues = {
    log_date: moment(),
    category: NULL,
    activity: NULL,
    duration: NULL,
  };

  const CtgData: any = _map(data?.data?.acweeks, (item: any, index: any) => {
    return {
      id: item?.activity_id,
      activity_name: item?.challengeactivity?.activity_name,
      activity_desc: item?.challengeactivity?.activity_desc,
    };
  });

  const validationSchema = Yup.object().shape({
    category: Yup.object().required('Select Category'),
    activity: Yup.string().required('Enter Activity (eg. Swimming, Yoga, etc)'),
    duration: Yup.string().required('Enter Duration'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const createResponse: any = await addUpdateQuery(
          '/challenge/schedule-challenge/add-activity',
          {
            challenge_id: data?.challengeDetails?.challenge_id,
            added_date:
              moment(values.log_date).format('YYYY-MM-DD') +
                ' ' +
                moment().format('HH:mm:ss') || NULL,
            activity_id: values?.category?.id,
            activity_cus_desc: values.activity,
            minutes: values.duration,
            schedule_join_id: data?.id,
            schedule_id: data.sc.id,
            action: 'add',
            user_id: user?.id,
            org_id: user?.org_id,
          }
        );
        if (createResponse?.data?.success === 1) {
          setLoading(false);
          successToast(createResponse?.data?.message);
          formik.resetForm();
          refreshList();
          setSelectedDesc(false);
        } else {
          setLoading(false);
          serverErrorToast(createResponse?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });
  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
    setSelectedDesc(false);
  };

  const handleFieldChange = (e: any) => {
    setSelectedDesc(e);
    handleChange(e);
  };

  return (
    <Fragment>
      <Form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }} mt={1}>
          <Grid size={{ xs: 12 }}>
            <TextFieldStyled
              label='Select Date'
              disableFuture={true}
              name='log_date'
              disableClearable
              minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
              formik={formik}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight={500} mb={1.5}>
              {t('Category')}
            </Typography>
            <SelectBox
              formik={formik}
              name='category'
              placeHolder='--Select Category--'
              mb='0px'
              list={CtgData}
              optionKey='activity_name'
              disableClearable
              disableSearch={true}
              onChange={(e: any) => {
                handleFieldChange(e);
              }}
              required
              disabled={fieldDisable}
            />

            {selectedDesc && (
              <Box
                sx={{
                  backgroundColor: 'var(--module-card-back-color)',
                  padding: '11px',
                  marginTop: '16px',
                  borderRadius: '8px',
                }}
              >
                <Typography
                  variant='body2'
                  fontWeight={500}
                  color='var(--primary-button-background-color)'
                >
                  {selectedDesc?.activity_name}
                </Typography>

                {selectedDesc?.activity_desc == '' ||
                !selectedDesc?.activity_desc ? (
                  t('Select other category')
                ) : (
                  <ViewMore
                    description={selectedDesc?.activity_desc}
                    maxChar={80}
                    fontsize={'1rem'}
                    weight={400}
                    sx={{ mt: 1 }}
                  />
                )}
              </Box>
            )}
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight={500} mb={1.5}>
              {t('Activity')}
            </Typography>
            <Input
              placeHolder='(Swimming, Yoga, etc)'
              name='activity'
              formik={formik}
              disabled={fieldDisable}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography fontWeight={500} mb={1.5}>
              {t('Duration')}
            </Typography>
            <Input
              placeHolder='Minutes'
              minValue={1}
              name='duration'
              type='number'
              formik={formik}
              disabled={fieldDisable}
            />
          </Grid>
          <Box width='100%' display='flex' mt={1}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text='Add Log'
              formik={formik}
              effect='progress'
              width={90}
              height={42}
              mr={15}
              disabled={fieldDisable}
            />
            <Button
              className='outline-primary'
              onClick={handleCancel}
              width={90}
              height={42}
              text={'Clear'}
              disabled={fieldDisable}
            />
          </Box>
        </Grid>
      </Form>
    </Fragment>
  );
};

export default OlympicForm;
