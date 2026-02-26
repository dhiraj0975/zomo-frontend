'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import { Form } from '@/styles/common';
import ControlledCheckbox from '@/components/CheckBox';
import Input from '@/components/Input/index';
import { useFormik } from 'formik';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { useErrorToast } from '@/utils/serverError';
import RenderHTMLText from '../HTMLText';
import { useApiQueries } from '@/api';
import * as Yup from 'yup';
import { dispatch } from '@/redux/store';
import CompanyLogo from '../CompanyLogo';
import { setCategoryCounts } from '@/redux/slices/pluginSlice';
import { setcategoryData } from '@/utils/localStorage';
import { useTranslation } from '@/contexts/LangContext';
import GroupButtons from '@/components/RadioButton';
import SignaturePadModal from '../SignaturePadModal';

import useLangTranslation from '@/contexts/useLangTranslation';
import moment from 'moment';
import { SignatureType } from '@common/mocks/users';

const LoginAgreement = ({ close, userData, popupDetails, logOutFunc }: any) => {
  const { addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['Agreement'],
  });
  const [loading, setLoading] = useState(false);
  const sucssesToast = useErrorToast('success');
  const { t } = useTranslation();
  const formattedDate = moment().format('MMM DD, YYYY');
  const [month, day, year] = formattedDate?.replace(',', '')?.split(' ');
  const finalTranslatedDate = `${t(month || '', month || '')} ${day}, ${year}`;

  const validationSchema = Yup.object().shape({
    signature: Yup.string().when('signatureType', {
      is: (val: any) => val === 'textfield',
      then: (schema) => schema.required('Please provide your signature'),
      otherwise: (schema) => schema.notRequired(),
    }),

    signaturepad: Yup.mixed().when('signatureType', {
      is: (val: any) => val === 'signPad',
      then: (schema) => schema.required('Please provide your signature'),
      otherwise: (schema) => schema.notRequired(),
    }),

    checkAll: Yup.boolean().oneOf([true], 'Please check to confirm agreement'),

    signatureType: Yup.string().required('Please select a signature type'),
  });

  const formik = useFormik({
    initialValues: {
      is_nolimit: false,
      checkAll: false,
      signature: '',
      signatureType: 'textfield',
      signaturepad: '',
    },
    validationSchema: validationSchema,

    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        let data = new FormData();
        data.append('popup_name', 'loginaggrement');
        data.append('user_sign', values.signature);
        data.append('user_id', userData?.id);
        data.append('org_id', userData.org_id);
        data.append('user_sign_image', values.signaturepad);
        // data.append('popup_status', '1');
        const response: any = await addUpdateQuery('/user/update-popup', data);
        if (response?.data?.success === 1) {
          dispatch(
            setCategoryCounts({
              key: 'agreement',
              value: 1,
            })
          );
          setcategoryData('agreement', 1);
          close();
          sucssesToast(response?.data?.message);
        }
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    if (userData?.company?.setting?.a_popup_require === 1) {
      logOutFunc();
    } else {
      close();
    }
  };
  return (
    <Box width={'100%'}>
      {userData?.company?.setting?.a_popup_logo_status === 1 && (
        <Box alignContent='center' textAlign='center'>
          <CompanyLogo />
        </Box>
      )}
      <Typography
        variant='h2'
        fontWeight={500}
        mt={2}
        mb={2}
        textAlign='center'
      >
        {popupDetails?.a_popup_title}
      </Typography>

      {popupDetails?.a_popup_text && (
        <RenderHTMLText text={popupDetails?.a_popup_text} />
      )}

      <Form onSubmit={formik.handleSubmit}>
        <div>
          <ControlledCheckbox
            formik={formik}
            name='checkAll'
            tooltip={false}
            label='Please check to confirm agreement'
            isRequired={true}
          />
        </div>
        <GroupButtons
          name='signatureType'
          formik={formik}
          label='Signature Type'
          list={SignatureType}
          required={true}
        />
        <Box marginTop={1} marginBottom={1}>
          {formik.values.signatureType === 'textfield' ? (
            <Input
              formik={formik}
              label='SIGNED'
              name='signature'
              type='text'
              height='56px'
              width='100%'
              required={formik.values.signatureType === 'textfield'}
            />
          ) : (
            <SignaturePadModal
              formik={formik}
              name='signaturepad'
              value={formik.values.signaturepad}
            />
          )}
        </Box>
        <div>
          <Typography variant='caption' color='var(--placeholder-text-color)'>
            {t('Date')} : {finalTranslatedDate}
          </Typography>
        </div>
        <FormControl
          sx={{
            mt: 1.5,
            mb: 1.5,
            flexDirection: 'row',
            gap: 1.3,
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Button
            className='outline-primary'
            onClick={handleCancel}
            text='Cancel'
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
          />
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Submit'
            width={119}
            mr={10}
          />
        </FormControl>
      </Form>
    </Box>
  );
};

export default LoginAgreement;
