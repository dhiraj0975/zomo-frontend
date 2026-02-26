'use client';
// React and State Management
import React, { useEffect, useState } from 'react';
import { Fragment } from 'react';
import { useFormik } from 'formik';

// Components
import CardStyled from '@/components/Card';
import ModuleNameTitle from '@/components/ModuleNameTitle';
import Input from '@/components/Input/index';
import HTMLTEXT from '@/components/HTMLText';

// Material-UI
import Box from '@mui/material/Box';

// Next.js
import Image from 'next/image';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import _find from 'lodash/find';
import { getDateFormat } from '@common/helpers/date';
import { EMPTY_STRING } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// Styles
import UserContainer from '@/components/Container/userContainer';
import Typography from '@mui/material/Typography';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import CompanyLogo from '@/components/CompanyLogo';

const User_view_agreement = () => {
  const { getOneQuery } = useApiQueries();
  useLangTranslation();
  const { user } = useAuth();
  const [Agreement, setAgreement] = useState<any[]>([]);
  const [AgrText, setAgrText] = useState<any[]>([]);
  const [AgrTitle, setAgrTitle] = useState<any[]>([]);
  const [formattedDate, setFormattedDate] = useState('');
  const [Date, setDate] = useState('');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const initialValues = {
    signature: '',
  };
  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setLoading(true);
    },
  });
  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const Contentresponse: any = await getOneQuery('company/meta/get-one', {
        user_id: user?.id,
        org_id: user?.org_id,
      });
      const Signresponse: any = await getOneQuery(
        'user-login-agreement/get-one',
        {
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );
      if (Contentresponse?.data?.success === 1) {
        setAgreement(Contentresponse?.data?.data);
        setAgrText(Contentresponse?.data?.data?.a_popup_text);
        setAgrTitle(Contentresponse?.data?.data?.a_popup_title);
      }
      if (Signresponse?.data?.success === 1) {
        formik.setFieldValue(
          'signature',
          Signresponse.data.data.user_sign || EMPTY_STRING
        );
        const formattedDate = getDateFormat(
          Signresponse.data.data.update,
          'DD MMMM YYYY'
        );
        setDate(formattedDate);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await setDefaultValue();
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return <ZomoLoadingScreen />;
  }

  return (
    <UserContainer pageTitle={'Agreement'} plugin={'Users'}>
      <ModuleNameTitle marginTop={60} title='Agreement' />
      <CardStyled testAlign='center'>
        <CompanyLogo />
        <Typography textAlign='center' variant='h2' mt={3} fontWeight={500}>
          <HTMLTEXT text={AgrTitle} />
        </Typography>

        <Typography textAlign='left' mt={3}>
          <HTMLTEXT text={AgrText} />
        </Typography>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '58px',
            alignItems: 'center',
          }}
        >
          <Box>
            <Typography textAlign='center' variant='body2' fontWeight={600}>
              {Date}
            </Typography>
          </Box>
          <Box>
            <Input
              formik={formik}
              disabled
              name='signature'
              label='Signature'
            />
          </Box>
        </Box>
      </CardStyled>
    </UserContainer>
  );
};

export default User_view_agreement;
