import React, { Fragment } from 'react';
import { DentalData, LabelValueItem, renderCard } from './common';
import moment from 'moment';
import { DATE_FORMATE } from '@common/constants/defaults';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _reduce from 'lodash/reduce';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import RenderHTMLText from '@/components/HTMLText';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  h4 {
    margin: 0;
  }

  span p {
    display: contents;
    margin: 0 !important;
  }
`;

const DentalConfirm = ({ formik, dentalData, filledData }: any) => {
  return (
    <>
      {renderCard(
        'Confirm Results',
        <Fragment>
          {formik?.values?.visit_date && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <LabelValueItem
                label='Patient First Visit Date'
                value={moment(formik?.values?.visit_date).format(
                  DATE_FORMATE.MM_DD_YYYY
                )}
              />
            </Grid>
          )}
          {formik?.values?.first_visit_date && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <LabelValueItem
                label='Patient First Visit Date'
                value={moment(formik?.values?.first_visit_date).format(
                  DATE_FORMATE.MM_DD_YYYY
                )}
              />
            </Grid>
          )}
          {formik?.values?.second_visit_date && (
            <Grid size={{ xs: 12, sm: 6 }}>
              <LabelValueItem
                label='Patient Second Visit Date'
                value={moment(formik?.values?.second_visit_date).format(
                  DATE_FORMATE.MM_DD_YYYY
                )}
              />
            </Grid>
          )}

          <Grid size={{ xs: 12, sm: 6 }}>
            <LabelValueItem
              label='Office Phone'
              value={formik?.values?.office_phone || '-'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <LabelValueItem
              label='Healthcare Provider Name'
              value={formik?.values?.first_name || '-'}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <LabelValueItem
              label='Email'
              value={formik?.values?.email || '-'}
            />
          </Grid>
        </Fragment>
      )}

      <Text
        alignItems='center'
        display='flex'
        justifyContent='center'
        mt={{
          xs: 1,
          sm: 1,
          md: 3,
        }}
      >
        <RenderHTMLText
          text={dentalData?.formText}
          sx={{
            textAlign: 'center',
          }}
        />
      </Text>
    </>
  );
};

export default DentalConfirm;
