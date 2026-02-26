import { FormikProps } from 'formik';
import { Fragment } from 'react';
import _map from 'lodash/map';
import Input from '@/components/Input';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from '@/contexts/LangContext';

const Recommendations = ({ formik }: { formik: FormikProps<any> }) => {
  const { t } = useTranslation();
  return (
    <Fragment>
      <Typography variant='body2' fontWeight={500}>
        {t('Recommendations')}
      </Typography>
      <Stack
        direction={{ sm: 'column', md: 'row' }}
        gap={{ xs: '16px', md: '24px' }}
      >
        <Input
          formik={formik}
          name='is_physician_follow'
          label='Physician Follow-up Visit'
        />
        <Input
          formik={formik}
          name='is_talk_to_coach'
          label='Talk To A Coach'
        />
      </Stack>
      <Stack
        direction={{ sm: 'column', md: 'row' }}
        gap={{ xs: '16px', md: '24px' }}
      >
        <Input
          formik={formik}
          name='is_join_challenge'
          label='Join A Challenge'
        />
        <Input formik={formik} name='is_learn_more' label='Learn More' />
      </Stack>
    </Fragment>
  );
};

export default Recommendations;
