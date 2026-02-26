import React, { Fragment } from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { renderCard } from './common';
import TextFieldStyled from '@/components/DatePicker';
import DatePicker from '@/components/DatePicker';

const OptometryForm = ({ optometristData, formik }: any) => {
  return (
    <Fragment>
      <Typography
        variant='body1'
        color='var(--primary-button-background-color)'
        fontWeight={400}
        mb={{
          xs: 1,
          sm: 2,
          md: 3,
        }}
      >
        {optometristData?.formText}
      </Typography>
      {renderCard(
        'Optometrist Visit Date',
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <DatePicker
              formik={formik}
              name='visit_date_optometrist'
              label='Optometrist Visit Date'
              marginBottom={16}
              disableFuture
              required
              sx={{
                '& .MuiInputLabel-root': {
                  textTransform: 'capitalize',
                },
              }}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Typography variant='body1' color='#6B7280' fontWeight={400}>
              {optometristData?.formBottomText}
            </Typography>
          </Grid>
        </Fragment>
      )}
    </Fragment>
  );
};

export default OptometryForm;
