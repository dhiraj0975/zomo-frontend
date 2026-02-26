import React, { useEffect } from 'react';
import { Fragment } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { renderCard } from './common';
import DatePicker from '@/components/DatePicker';
import moment from 'moment';
import { useErrorToast } from '@/utils/serverError';
import { DATE_FORMATE, NULL } from '@common/constants/defaults';

const DentalForm = ({ dentalData, formik, setDisableContinue }: any) => {
  const errorToast = useErrorToast('error');
  useEffect(() => {
    if (dentalData) {
      if (dentalData?.showNumberOfFields === 2) {
        if (dentalData?.fieldOne?.[0]?.date) {
          formik.setFieldValue(
            'first_visit_date',
            moment(dentalData?.fieldOne?.[0]?.date, DATE_FORMATE.MM_DD_YYYY)
          );
        }
        if (dentalData?.fieldTwo?.[0]?.date) {
          formik.setFieldValue(
            'second_visit_date',
            moment(dentalData?.fieldTwo?.[0]?.date, DATE_FORMATE.MM_DD_YYYY)
          );
        }
      } else if (dentalData?.showNumberOfFields === 1) {
        if (dentalData?.fieldOne?.[0]?.date) {
          formik.setFieldValue(
            'visit_date',
            moment(dentalData?.fieldOne?.[0]?.date, DATE_FORMATE.MM_DD_YYYY)
          );
        }
      }

      if (
        dentalData?.buttonDisabled === 1 &&
        dentalData?.buttonDisabledMessage !== ''
      ) {
        setDisableContinue(true);
        errorToast(dentalData?.buttonDisabledMessage);
      }
    }
  }, [dentalData]);

  return (
    <Fragment>
      <Typography
        variant='body2'
        fontWeight={400}
        color='var(--primary-button-background-color)'
        mb={{
          xs: 1,
          sm: 1,
          md: 3,
        }}
      >
        {dentalData?.formText}
      </Typography>
      {renderCard(
        'Dental Visit Date',
        <Fragment>
          {dentalData?.showNumberOfFields === 2 ? (
            <Fragment>
              <Grid size={{ xs: 12, sm: 6 }}>
                <DatePicker
                  formik={formik}
                  name='first_visit_date'
                  label={dentalData?.fieldOne?.[0]?.fieldName}
                  disabled={
                    dentalData?.fieldOne?.[0]?.disabled === 1 ? true : false
                  }
                  maxDate={
                    formik?.values?.second_visit_date
                      ? formik?.values?.second_visit_date
                      : NULL
                  }
                  disableFuture
                  required
                  capitalizeLabel
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <DatePicker
                  formik={formik}
                  name='second_visit_date'
                  label={dentalData?.fieldTwo?.[0]?.fieldName}
                  disabled={
                    dentalData?.fieldTwo?.[0]?.disabled === 1 ? true : false
                  }
                  minDate={
                    formik?.values?.first_visit_date
                      ? formik?.values?.first_visit_date
                      : NULL
                  }
                  disableFuture
                  required
                  capitalizeLabel
                />
              </Grid>
            </Fragment>
          ) : (
            dentalData?.showNumberOfFields === 1 && (
              <Fragment>
                <Grid size={{ xs: 12 }}>
                  <DatePicker
                    formik={formik}
                    name='visit_date'
                    label={dentalData?.fieldOne?.[0]?.fieldName}
                    disabled={
                      dentalData?.fieldOne?.[0]?.disabled === 1 ? true : false
                    }
                    disableFuture
                    required
                    capitalizeLabel
                  />
                </Grid>
              </Fragment>
            )
          )}
          <Grid size={{ xs: 12 }}>
            <Typography
              variant='body1'
              color='#6B7280'
              fontWeight={400}
              mb={{
                xs: 1,
                sm: 1,
                md: 2,
              }}
            >
              {dentalData?.formBottomText}
            </Typography>
          </Grid>
        </Fragment>
      )}
    </Fragment>
  );
};

export default DentalForm;
