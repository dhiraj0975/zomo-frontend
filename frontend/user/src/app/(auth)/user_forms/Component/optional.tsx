import { Fragment, useEffect } from 'react';
import { renderCard } from './common';
import Typography from '@mui/material/Typography';
import CardStyled from '@/components/Card';
import RenderHTMLText from '@/components/HTMLText';
import _isEmpty from 'lodash/isEmpty';
import { useSearchParams } from 'next/navigation';

const Optional = ({ formik, nextStepsDatas, handleResetData }: any) => {
  const searchParams = useSearchParams();
  const Currentstep = searchParams.get('step');
  useEffect(() => {
    if (Currentstep === 'thanks') {
      handleResetData();
    }
  }, []);

  const Thankyoutext = `<h4>Thank you for entering your patient's information. The patient has been notified to login and view their results.</h4>`;
  return (
    <Fragment>
      <CardStyled backgroundColor={'var(--body-background-color)'}>
        <Typography
          color='var(--primary-button-background-color)'
          fontSize='1.125rem'
          fontWeight={600}
          component='div'
        >
          <RenderHTMLText
            text={_isEmpty(nextStepsDatas) ? Thankyoutext : nextStepsDatas}
          />
        </Typography>
      </CardStyled>
    </Fragment>
  );
};

export default Optional;
