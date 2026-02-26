'use client';

import { Fragment } from 'react';
import { useServerToast } from '@/utils/serverError';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import TextFieldStyled from '@/components/DatePicker';
import SelectBox from '@/components/SelectBox';
import React from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { Form } from '@/styles/common';

const EventFilter = () => {
  const [loading, setLoading] = React.useState(false);
  const [daterange, setDateRange] = React.useState(false);
  const serverErrorToast = useServerToast();
  const [statusOptions] = React.useState([
    { value: '1', label: 'This Week' },
    { value: '2', label: 'Next Week' },
    { value: '3', label: 'This Month' },
    { value: '4', label: 'Next Month' },
    { value: '5', label: 'Date Range' },
  ]);
  const initialValues = {
    filter_option: NULL,
    from_date: NULL,
    to_date: NULL,
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        setLoading(false);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });
  const handleCancel = () => {
    formik.resetForm();
    setDateRange(false);
  };
  const handleDateRange = (event: any) => {
    event.value === '5' ? setDateRange(true) : setDateRange(false);
  };

  return (
    <div>
      <Form onSubmit={formik.handleSubmit}>
        <Grid container spacing={1}>
          <Grid>
            <div>
              <SelectBox
                formik={formik}
                placeHolder='Slect Filter'
                name='filter_option'
                height={43}
                width={160}
                list={statusOptions}
                disableClearable
                optionKey='label'
                onChange={(event: any) => handleDateRange(event)}
                mb='0'
              />
            </div>
          </Grid>
          {daterange && (
            <Fragment>
              <Grid>
                <TextFieldStyled
                  formik={formik}
                  name='from_date'
                  placeHolder='Start Date'
                  type='date'
                  height={43}
                  width={160}
                />
              </Grid>
              <Grid marginTop={1}>-</Grid>
              <Grid>
                <TextFieldStyled
                  formik={formik}
                  name='to_date'
                  placeHolder='End Date'
                  type='date'
                  height={43}
                  width={160}
                />
              </Grid>
            </Fragment>
          )}
          <Grid>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              text='Filter'
              width={80}
              mr={10}
            />
            <Button
              className='outline-primary'
              onClick={handleCancel}
              text='Clear'
              width={80}
            />
          </Grid>
        </Grid>
      </Form>
    </div>
  );
};

export default EventFilter;
