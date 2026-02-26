import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Fragment } from 'react';
import _map from 'lodash/map';
import { renderCard } from './common';
import GroupButtons from '@/components/RadioButton';
import RenderHTMLText from '@/components/HTMLText';

const TobaccoForm = ({ tobaccoData, formik }: any) => {
  return (
    <Fragment>
      {renderCard(
        tobaccoData?.title,
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <Typography
              variant='body2'
              color='#6B7280'
              fontWeight={400}
              letterSpacing={'0.4px'}
              component={'div'}
            >
              <RenderHTMLText text={tobaccoData?.formText} />
            </Typography>
          </Grid>

          <Grid size={{ xs: 12 }}>
            <GroupButtons
              name='tobacco_option'
              formik={formik}
              fontWeight={500}
              fontSize='1rem'
              list={_map(
                tobaccoData?.tobaccoOption,
                (option: { id: any; value: any }) => ({
                  value: option?.id,
                  name: option?.value,
                })
              )}
            />
          </Grid>
          <Typography
            variant='body2'
            color='#6B7280'
            fontWeight={400}
            letterSpacing={'0.4px'}
            component={'div'}
          >
            <RenderHTMLText text={tobaccoData?.formText2} />
          </Typography>
        </Fragment>
      )}
    </Fragment>
  );
};

export default TobaccoForm;
