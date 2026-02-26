'use client';

import CardStyled from '@/components/Card';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import Button from '@/components/Button';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useFormik } from 'formik';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import React, { useEffect } from 'react';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  UNDEFINED,
} from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import RenderHTMLText from '@/components/HTMLText';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import styled from '@emotion/styled';
import { useRouter } from 'next/navigation';
import UserContainer from '@/components/Container/userContainer';

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    /* line-height: 30px; */
    margin: 0;
    line-height: 21px !important;
    margin-bottom: 1rem;
  }

  a {
    color: var(--link-color);
  }
`;
const DentalUse = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  useLangTranslation();
  const { t } = useTranslation();
  const { user } = useAuth();
  const router = useRouter();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [formValues, setFormValues] = React.useState<any>();
  const [loading, setLoading] = React.useState(false);
  const initialValues = {
    signature: '',
  };
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getListQuery(
        '/health-checkup/authorizations/get-one',
        {
          form_type: 'Dental',
          user_id: user?.id,
        }
      );
      if (response?.data?.success === 1) {
        setLoading(false);
        setFormValues(response?.data?.data);

        formik.setFieldValue(
          'signature',
          response?.data?.data?.filldata?.signature
        );
      } else {
        setLoading(false);
        return serverErrorToast(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const formik = useFormik({
    initialValues: initialValues,

    onSubmit: async (values: any) => {
      const isUpdate = !_isEmpty(formValues?.filldata);
      const url = isUpdate
        ? '/health-checkup/authorizations/update'
        : '/health-checkup/authorizations/create';

      const payload = {
        id: isUpdate ? formValues?.filldata?.id : UNDEFINED,
        user_id: user?.id,
        signature: values?.signature,
        type_of_form: 'Dental',
      };

      try {
        const response = await addUpdateQuery(
          url,
          payload,
          isUpdate ? 'put' : UNDEFINED
        );

        if (response?.data?.success === 1) {
          successToast(response?.data?.message);
          formik.resetForm();
          router.push('/activities');
        } else {
          serverErrorToast(response?.data?.message);
        }
      } catch (error) {
        serverErrorToast(error);
      }
    },
  });
  const handleCancel = () => {
    formik.resetForm();
    router.push('/activities');
  };

  return (
    <UserContainer pageTitle={'Activities'} plugin={'Incentive'}>
      {loading ? (
        <CardStyled
          ModelTitle='Dental Visit Form'
          boxShadow='0px 10px 10px -2px #0000000A'
        >
          <ZomoLoadingScreen />
        </CardStyled>
      ) : !_isEmpty(formValues) ? (
        <>
          <CardStyled
            ModelTitle='Dental Visit Form'
            boxShadow='0px 10px 10px -2px #0000000A'
          >
            <Text>
              <RenderHTMLText text={formValues?.contentData} />
            </Text>
            <Box marginTop={3}>
              <Typography fontSize='1rem' fontWeight={400} lineHeight='25px'>
                {formValues?.otherTitles?.[0]?.signature} :{' '}
                {formValues?.filldata?.signature}
              </Typography>
              <Typography fontSize='1rem' fontWeight={400} lineHeight='25px'>
                {formValues?.otherTitles?.[0]?.name} : {user?.full_name}
              </Typography>
              <Typography fontSize='1rem' fontWeight={400} lineHeight='25px'>
                {formValues?.otherTitles?.[0]?.memberId} : {user?.code}
              </Typography>
              <Typography fontSize='1rem' fontWeight={400} lineHeight='25px'>
                {formValues?.otherTitles?.[0]?.completedDate} :{' '}
                {formValues?.filldata?.date_completed}
              </Typography>
            </Box>
          </CardStyled>
          <CardStyled boxShadow='0px 10px 10px -2px #0000000A'>
            <Form onSubmit={formik.handleSubmit} noValidate>
              <Stack gap={1}>
                <Input
                  formik={formik}
                  name='signature'
                  label={formValues?.otherTitles?.[0]?.signature}
                  height={56}
                  width={267}
                />
                <Typography fontSize='1rem' fontWeight={400}>
                  {formValues?.otherTitles?.[0]?.name}: {user?.full_name}
                </Typography>
                <Typography fontSize='1rem' fontWeight={400}>
                  {formValues?.otherTitles?.[0]?.completedDate} :{' '}
                  {formValues?.filldata?.date_completed}
                </Typography>
                <Typography fontSize='1rem' fontWeight={400}>
                  {formValues?.otherTitles?.[0]?.memberId} : {user?.code}
                </Typography>
              </Stack>
              <Box display='flex' gap={2} mt={2}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Save'
                  effect='progress'
                  width='fit-content'
                />
                <Button
                  className='outline-primary'
                  width='42px'
                  onClick={handleCancel}
                  text='Cancel'
                />
              </Box>
            </Form>
          </CardStyled>
        </>
      ) : (
        <CardStyled
          ModelTitle='Dental Visit Form'
          boxShadow='0px 10px 10px -2px #0000000A'
        >
          <Grid container spacing={3} my={2}>
            <Grid size={{ xs: 12 }} textAlign={'center'} mt={10}>
              <NoDataFoundSvg line1='Something' line2='Went Wrong' />
            </Grid>
          </Grid>
        </CardStyled>
      )}
    </UserContainer>
  );
};

export default DentalUse;
