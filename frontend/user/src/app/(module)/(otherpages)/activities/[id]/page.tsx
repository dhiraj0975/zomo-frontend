'use client';

import CardStyled from '@/components/Card';
import GroupButtons from '@/components/RadioButton';
import Input from '@/components/Input/index';
import { Form } from '@/styles/common';
import Button from '@/components/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useFormik } from 'formik';
import React, { Fragment } from 'react';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';

const CertifyList = [
  { value: '1', name: 'Non-tobacco user' },
  { value: '2', name: 'Tobacco user' },
  {
    value: '3',
    name: 'Tobacco user planning on participating in a tobacco cessation program',
  },
];

const ActivitiesAllFroms = ({ params }: any) => {
  useLangTranslation({
    menu: ['Activities'],
    sub_menu: {
      Activities: ['Activities'],
    },
  });
  const { t } = useTranslation();
  const FormId = params.id;
  const { user } = useAuth();
  const [loading, setLoading] = React.useState(false);

  const initialValues = {
    is_tobacco_user: { value: NULL, label: NULL },
  };
  const FormTitle =
    FormId === '1'
      ? 'Tobacco Affidavit'
      : 'Participant Release of Health Information';
  const FormName =
    FormId === 1
      ? 'Tobacco Affidavit'
      : FormId == 2
      ? 'Optometrist Form'
      : FormId == 3
      ? 'Dental Visit Form'
      : FormId == 4
      ? 'Physician Form'
      : FormId == 5
      ? 'Preventive Care Form'
      : FormId == 6
      ? 'Fitness Videos'
      : FormId == 7
      ? 'Tobacco Affidavit'
      : FormId == 8
      ? 'Dental Exam'
      : '';
  const formik = useFormik({
    initialValues: initialValues,

    onSubmit: async (values: any) => {
      setLoading(true);
      try {
        setLoading(false);
      } catch (error) {}
    },
  });
  const handleCancel = () => {
    formik.resetForm();
  };
  return (
    <div>
      {/* Tobacco Form */}
      {FormId === '1' ? (
        <Fragment>
          <CardStyled
            ModelTitle={FormTitle}
            boxShadow='0px 10px 10px -2px #0000000A'
          >
            <Typography>
              {`It's worth noting that fitness is a journey and not a destination.
              It's not about achieving a certain body type but about embracing a
              lifestyle that supports health and well-being. Setting realistic
              goals, staying consistent, and being patient with oneself are key
              to long-term success in maintaining fitness. It's also important
              to adapt one's fitness routine as circumstances change, ensuring
              that it remains enjoyable and sustainable.`}
            </Typography>
            <Box marginTop={3}>
              <Typography>{t('Signature')} : ABC</Typography>
              <Typography>{t('Name')}: Chat UserB</Typography>
              <Typography>
                {t('I hereby certify that I am a')}: Tobacco user planning on
                participating in a tobacco cessation program
              </Typography>
              <Typography>
                {t('Completed Date')} : 25 Dec 2023 3:00AM
              </Typography>
            </Box>
          </CardStyled>
          <CardStyled boxShadow='0px 10px 10px -2px #0000000A'>
            <Form onSubmit={formik.handleSubmit} noValidate>
              <GroupButtons
                name='is_tobacco_user'
                formik={formik}
                isObject
                value={formik.values.is_tobacco_user.value}
                label={
                  <Typography
                    color='var(--placeholder-text-color)'
                    fontWeight={500}
                  >
                    {t('I hereby certify that I am a')} :
                  </Typography>
                }
                list={CertifyList}
              />
              <Typography mt={1.25}>
                The benefits of physical fitness extend beyond the individual to
                have a positive impact on society as a whole. A fit and healthy
                population tends to have lower healthcare costs, reduced
                absenteeism from work, and a greater overall productivity.
                Moreover, fitness can promote a sense of community as people
                come together in group activities like sports, fitness classes,
                or team workouts.
              </Typography>
              <Box marginTop={0.5}>
                <div>
                  <Input
                    formik={formik}
                    name='signature'
                    label='Signature'
                    height={56}
                    width={267}
                  />
                </div>
                <Typography mt={0.5}>
                  {t('Signature')} : {formik.values.signature}
                </Typography>
                <Typography>{t('Name')}: Chat UserB</Typography>
              </Box>
              <Box mt={4} sx={{ flexGrow: 1 }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Send Invitation'
                  width={119}
                  mr={10}
                />
                <Button
                  className='outline-primary'
                  width='42px'
                  onClick={handleCancel}
                  text='Close'
                />
              </Box>
            </Form>
          </CardStyled>
        </Fragment>
      ) : (
        <Fragment>
          {/* Other Forms */}

          <CardStyled
            ModelTitle={FormTitle}
            boxShadow='0px 10px 10px -2px #0000000A'
          >
            <Box display='flex' gap={0.2} alignItems='baseline'>
              <Typography>
                The {user?.company?.name} Wellness Program is a free and
                voluntary program offered through{' '}
              </Typography>
              <Typography fontWeight={500}>Zomo Health.</Typography>
            </Box>
            <Typography mt={1.75}>
              The Wellness Program encourages you to engage in preventive{' '}
              {FormName}. This form allows your optometrist to share the
              completion of your visit ({FormName} Packet) with Zomo Health .
            </Typography>
            <Typography mt={1.75}>
              {`The ${FormName} Packet and any personal health information will
              only be used and accessed by Zomo Health ${
                user?.company?.name
              }${' '}
              will not have access to any participant's personal health
              information at any time. All health information will be kept
              private and safe, consistent with the standards set forth in the
              Health Insurance Portability and Accountability Act (HIPAA),
              Health Information Technology for Economic and Clinical Health Act
              (HITECH) and all other applicable laws. Zomo Health will not
              release your information unless authorized or required by law.${' '}
              ${user?.company?.name} will know if you participated but your
              personal health information will not be shared.`}
            </Typography>
            <Box display='flex' gap={0.2} marginTop={1} alignItems='baseline'>
              <Typography>
                If you agree with the statements below, please sign this form.
              </Typography>
              <Typography
                fontWeight={500}
                color='var(--mockbackgroundprimary)'
                className='cursor-pointer'
                sx={{
                  textDecoration: 'underline',
                }}
                onClick={() => {
                  alert('clicked');
                }}
              >
                Be sure to give this form to your optometrists office when you
                have your preventive visit.
              </Typography>
            </Box>
            <Box marginLeft={4} marginTop={1}>
              <ul>
                <li>
                  <Typography>
                    I authorize the release of all personal health information
                    on the {FormName} Packet to Zomo Health.
                  </Typography>
                </li>
                <li>
                  <Typography>
                    My permission is voluntary. I can change my mind and cancel
                    this consent at any time by contacting
                    support@zomohealth.com.
                  </Typography>
                </li>
                <li>
                  <Typography>
                    I understand that cancelling my consent will not be
                    effective where Zomo Health has already acted on my prior
                    consent.
                  </Typography>
                </li>
              </ul>
            </Box>
            <Box marginTop={3}>
              <Typography>{t('Signature')} : ABC</Typography>
              <Typography>{t('Name')}: Chat UserB</Typography>
              <Typography>
                {t('Completed Date')} : 25 Dec 2023 3:00AM
              </Typography>
              <Typography>{t('Member ID')}: CI508421</Typography>
            </Box>
          </CardStyled>
          <CardStyled>
            <Form onSubmit={formik.handleSubmit} noValidate>
              <Box>
                <div>
                  <Input
                    formik={formik}
                    name='signature'
                    label='Signature'
                    height={56}
                    width={267}
                  />
                </div>
                <Typography mt={0.5}>
                  {t('Name')} : {formik.values.signature}
                </Typography>
                <Typography>
                  {t('Last Completed Date')} : 25 Dec 2023 3:00AM
                </Typography>
                <Typography>{t('Member ID')} : CI508421</Typography>
              </Box>
              <Box mt={3} sx={{ flexGrow: 1 }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Send Invitation'
                  width={119}
                  mr={10}
                />
                <Button
                  className='outline-primary'
                  width='42px'
                  onClick={handleCancel}
                  text='Close'
                />
              </Box>
            </Form>
          </CardStyled>
        </Fragment>
      )}
    </div>
  );
};

export default ActivitiesAllFroms;
