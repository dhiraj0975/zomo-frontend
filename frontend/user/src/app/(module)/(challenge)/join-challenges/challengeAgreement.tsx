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
import RenderHTMLText from '@/components/HTMLText';
import * as Yup from 'yup';
import { useTranslation } from '@/contexts/LangContext';
import { getCurrentDate } from '@common/helpers/date';
import GroupButtons from '@/components/RadioButton';

import styled from '@emotion/styled';
import { SignatureType } from '@common/mocks/users';
import SignaturePadModal from '@/components/SignaturePadModal';
import moment from 'moment';

const AgreementContainer = styled(Box)`
  padding: 1.5rem;
  border-radius: 12px;
  margin-top: 20px;
  margin-bottom: 20px;
  background-color: var(--body-background-color);
  max-height: 400px;
  overflow-y: auto;
`;
const StyledFormControl = styled(FormControl)`
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  flex-direction: row;
  gap: 1.3rem;
  justify-content: center;
  width: 100%;
`;

const Challenge_Agreement = ({ close, popupDetails, joinTrue, cName }: any) => {
  const [loading, setLoading] = useState(false);
  const { t } = useTranslation();
  const errorToast = useErrorToast('error');
  const agreementPopupDetails = popupDetails?.Agreement;
  const formattedDate = moment().format('MMM DD, YYYY');
  const [month, day, year] = formattedDate?.replace(',', '')?.split(' ');
  const finalTranslatedDate = `${t(month || '', month || '')} ${day}, ${year}`;

  const validationSchema = Yup.object().shape({
    signature: Yup.string().when('signatureType', {
      is: (val: any) => val === 'textfield',
      then: (schema) => schema.required(t('Please provide your signature')),
      otherwise: (schema) => schema.notRequired(),
    }),

    signaturepad: Yup.mixed().when('signatureType', {
      is: (val: any) => val === 'signPad',
      then: (schema) => schema.required(t('Please provide your signature')),
      otherwise: (schema) => schema.notRequired(),
    }),

    checkAll: Yup.boolean().oneOf(
      [true],
      t('Please check to confirm agreement')
    ),

    signatureType: Yup.string().required(t('Please select a signature type')),
  });

  const formik = useFormik({
    initialValues: {
      agreement_signed: '',
      checkAll: false,
      signature: '',
      signatureType: 'textfield',
      signaturepad: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        const payload = {
          challenge_id: agreementPopupDetails?.challenge_id,
          signature_image: values.signaturepad,
          agreement_signed: values.signature,
          signature_type: values.signatureType === 'signPad' ? '1' : '',
        };
        await joinTrue(payload);
        // close();
      } catch (error) {
        // Handle error
      } finally {
        setLoading(false);
      }
    },
  });

  const handleCancel = () => {
    close();
  };

  return (
    <div>
      <Box>
        <div>
          <Typography
            variant='h2'
            fontWeight={500}
            lineHeight={1.5}
            textAlign={'center'}
          >
            {t('Agreement')}
          </Typography>
        </div>
        <AgreementContainer>
          <Typography
            variant='subtitle1'
            fontWeight={500}
            lineHeight={1.5}
            // mb={2}
          >
            <RenderHTMLText text={agreementPopupDetails?.agreement_text} />
          </Typography>
        </AgreementContainer>
        <Form onSubmit={formik.handleSubmit}>
          <ControlledCheckbox
            formik={formik}
            name='checkAll'
            tooltip={false}
            label='Please check to confirm agreement'
            isRequired={true}
          />

          <Box marginTop={1} marginBottom={1}>
            <GroupButtons
              name='signatureType'
              formik={formik}
              label='Signature Type'
              list={SignatureType}
              required={true}
              onChange={() => {
                formik.setFieldValue('signature', '');
                formik.setFieldValue('signaturepad', '');
              }}
            />
          </Box>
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
          <Typography
            // variant='caption'
            fontSize={14}
            fontWeight={400}
            lineHeight={1.5}
            color='var(--placeholder-text-color)'
          >
            {t('Date')}: {finalTranslatedDate}
          </Typography>
          <StyledFormControl>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text='Submit'
              width={119}
            />
            <Button
              className='outline-primary'
              onClick={handleCancel}
              text={'Cancel'}
              HoverbgColor='var(--primary-button-background-color)'
              HoverColor='white'
              mr={10}
            />
          </StyledFormControl>
        </Form>
      </Box>
    </div>
  );
};

export default Challenge_Agreement;
