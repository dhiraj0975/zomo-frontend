'use client';

import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Input from '@/components/Input/index';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import {
  EMPTY_STRING,
  PRIVATE_BUCKET_IMAGE_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import useLangTranslation from '@/contexts/useLangTranslation';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import RenderHTMLText from '@/components/HTMLText';
import UserContainer from '@/components/Container/userContainer';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import { useTranslation } from '@/contexts/LangContext';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { RootState, useSelector } from '@/redux/store';
import CompanyLogo from '@/components/CompanyLogo';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';

const Agreement = () => {
  const { getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Common'],
    sub_menu: { Common: ['Common', 'Menu', 'Month', 'Timezone', 'Agreement'] },
  });
  const { user } = useAuth();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const [agreementData, setAgreementData] = useState<any>({});
  const serverErrorToast = useServerToast();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [signatureData, setSignatureData] = useState<any>({});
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
      const Contentresponse: any = await getOneQuery('/company/meta/get-one', {
        org_id: user?.org_id,
        user_id: user?.id,
      });
      const Signresponse: any = await getOneQuery(
        '/user-login-agreement/get-one',
        {
          user_id: user?.id,
          org_id: user?.org_id,
        }
      );
      if (
        Contentresponse?.data?.success === 1 ||
        Signresponse?.data?.success === 1
      ) {
        setLoading(false);
        setAgreementData(Contentresponse?.data?.data);
        setSignatureData(Signresponse?.data?.data);
      }
      if (Signresponse?.data?.success === 1) {
        formik.setFieldValue(
          'signature',
          Signresponse?.data?.data?.user_sign || EMPTY_STRING
        );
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

  return (
    <UserContainer pageTitle={'Agreement'} plugin={'Users'}>
      <CardStyled
        ModelTitle={t(
          `Agreement_${user?.org_id}`,
          matchedTitlesMap['Agreement'] || 'Agreement'
        )}
      >
        {loading ? (
          <ZomoLoadingScreen />
        ) : (
          <>
            {agreementData?.a_popup_logo_status === 1 && (
              <Box display='flex' justifyContent='center'>
                <CompanyLogo />
              </Box>
            )}
            <Typography
              variant={'h2'}
              textAlign='center'
              mt={3}
              mb={3}
              fontWeight={500}
            >
              {agreementData?.a_popup_title}
            </Typography>

            <RenderHTMLText
              text={agreementData?.a_popup_text}
              sx={{
                color: 'var(--module-card-light-text-color)',
                textAlign: 'inherit',
              }}
            />
            <Stack
              direction={{ xs: 'column-reverse', md: 'row' }}
              justifyContent='space-between'
              alignItems={{ xs: 'flex-start', md: 'center' }}
              gap={1.75}
              mt={12}
            >
              <Typography
                textAlign={'center'}
                variant='body2'
                fontWeight={500}
                color='var(--module-card-light-text-color)'
              >
                {signatureData?.created}
              </Typography>
              {signatureData?.user_sign_image ? (
                <Box
                  display={'flex'}
                  flexDirection={'row'}
                  alignItems={'center'}
                >
                  <Typography
                    textAlign={'center'}
                    variant='body2'
                    fontWeight={500}
                    color='var(--module-card-light-text-color)'
                    mt={'12px'}
                    mr={'12px'}
                  >
                    {t('Signature')}:
                  </Typography>
                  <ViewPrivateFileSection
                    type={
                      PRIVATE_BUCKET_IMAGE_TYPE.COMPANY_WELCOME_USER_ATTACHMENT
                    }
                    fileUrl={signatureData?.user_sign_image}
                    dowenloadIcon={false}
                    borderColor='transparent'
                  />
                </Box>
              ) : (
                <Input
                  formik={formik}
                  name='signature'
                  label='Signature'
                  width={isMobile ? '100%' : '260px'}
                  disabled={true}
                />
              )}
            </Stack>
          </>
        )}
      </CardStyled>
    </UserContainer>
  );
};

export default Agreement;
