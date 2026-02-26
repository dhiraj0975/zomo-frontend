import { FormikProps } from 'formik';
import { Fragment, useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { useTranslation } from '@/contexts/LangContext';
import { useParams } from 'next/navigation';
import { getFromMails } from '@/redux/actions/oragnizationActions/communication';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';

const FromMail = ({ formik }: { formik: FormikProps<any> }) => {
  const { getPaginationQuery } = useApiQueries();
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : null;
  const [fromMail, setFromMail] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();

  useEffect(() => {
    if (editId) {
      setDefaultValue(editId);
    }
  }, [editId]);

  const setDefaultValue = async (editId: any) => {
    setLoading(true);
    const res = await getFromMails(getPaginationQuery, { id: editId });
    if (res?.success === 1) {
      setFromMail(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <CardStyled mb={20}>
      <Typography variant='body2' fontWeight={500} mb={3}>
        {t('From Email')}
        <Typography
          component={'span'}
          variant='body2'
          ml={1}
          fontWeight={500}
          color='var(--error-text-color)'
        >
          *
        </Typography>
      </Typography>
      <Stack
        direction={'row'}
        gap={{ xs: '16px', md: '24px' }}
        flexWrap={'wrap'}
      >
        {_map(fromMail, (item) => (
          <Fragment key={item.id}>
            <Button
              className='outline-primary'
              text={item.email}
              textColor={
                formik.values?.from_email_id === item.id
                  ? 'var(--primary-button-text-color)'
                  : ''
              }
              borderColor={
                formik.values?.from_email_id === item.id
                  ? 'var(--primary-button-background-color)'
                  : ''
              }
              backgroundColor={
                formik.values?.from_email_id === item.id
                  ? 'linear-gradient(90deg, color-mix(in srgb, var(--primary-button-background-color), #fff 10%), color-mix(in srgb, var(--primary-button-background-color), #000 50%))'
                  : ''
              }
              onClick={() => {
                formik.setFieldValue('from_email_id', item.id);
              }}
              width={'auto'}
            />
          </Fragment>
        ))}
      </Stack>
      {formik.touched?.from_email_id && formik.errors?.from_email_id && (
        <Typography variant='caption' mb={1} color='var(--error-text-color)'>
          {t(formik.errors?.from_email_id as string)}
        </Typography>
      )}
    </CardStyled>
  );
};

export default FromMail;
