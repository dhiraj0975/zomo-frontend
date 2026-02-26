'use client';
import { Fragment, useEffect, useState } from 'react';
import CardStyled from '@/components/Card';
import Input from '@/components/Input/index';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import moment from 'moment';
import Image from 'next/image';
import {
  renderCard,
  renderInput,
  renderTextFieldStyled,
} from './Component/common';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import GroupButtons from '@/components/RadioButton';
import { useParams } from 'next/navigation';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
  RESET_STORE,
  SCREEN_SOLUTION,
  validPhoneNumber,
} from '@common/constants/defaults';
import { SpouseRegistrationSVG } from '@/images/WithoutLogin';
import { dispatch, RootState, store, useSelector } from '@/redux/store';

import useAuth from '@/contexts/useAuth';
import { getWhithoutLoginSpouseData } from '@/redux/slices/WithoutloginUserSlice';
import _isEmpty from 'lodash/isEmpty';
import { useApiQueries } from '@/api';

import { useErrorToast, useServerToast } from '@/utils/serverError';
import GlobalModel from '@/components/Modal/GlobalModel';
import RenderHTMLText from '@/components/HTMLText';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

const GenderList = [
  { value: 'male', name: 'Male' },
  { value: 'female', name: 'Female' },
  { value: 'other', name: 'Other' },
];

const SpouseRegistration = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const params = useParams<{ id: string[] }>();
  const relationship_id = params?.id?.[0] ? params.id[0] : NULL;
  const activation_key = params?.id?.[1] ? params.id[1] : NULL;
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('lg'));
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { login } = useAuth();
  const [ssoPopup, setssoPopup] = useState(false);
  const [sspData, setsspData] = useState<any>(null);
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);

  const {
    whithoutLoginSpouseLoading,
    whithoutLoginSpouseData,
    whithoutLoginSpouseError,
  } = useSelector((state: RootState) => state.WithoutloginUserSlice);

  useEffect(() => {
    if (
      _isEmpty(whithoutLoginSpouseData) &&
      !whithoutLoginSpouseLoading &&
      !whithoutLoginSpouseError
    ) {
      dispatch(
        getWhithoutLoginSpouseData(getListQuery, {
          relationship_id: relationship_id,
          activation_key: activation_key,
        })
      );
    }
  }),
    [];

  const initialValues = {
    newPassword: EMPTY_STRING,
    retypeNewPassword: EMPTY_STRING,
    first_name: EMPTY_STRING,
    middle_name: EMPTY_STRING,
    last_name: EMPTY_STRING,
    email: EMPTY_STRING,
    personal_email: EMPTY_STRING,
    cphone: EMPTY_STRING,
    wphone: EMPTY_STRING,
    hphone: EMPTY_STRING,
    dob: NULL,
    gender: GenderList[0]?.value,
  };

  const validationSchema = Yup.object({
    newPassword: Yup.string()
      .min(8, 'Passwords must be at least 8 characters long.')
      .max(255, 'Passwords must be at most 255 characters long')
      .required('New password field is required.')
      .notOneOf(
        [Yup.ref('oldPassword')],
        'New password must be different from old password.'
      ),
    retypeNewPassword: Yup.string()
      .oneOf([Yup.ref('newPassword')], 'Passwords must match')
      .min(
        8,
        'Password and Re-enter Password must be at least 8 characters long.'
      )
      .max(
        255,
        'Password and Re-enter Password must be at most 255 characters long.'
      )
      .required('Re-enter password field is required.'),
    first_name: Yup.string().required('First name is required'),
    last_name: Yup.string().required('Last name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    cphone: Yup.string()
      .matches(validPhoneNumber, 'Invalid phone number')
      .required('Cell phone is required'),
    dob: Yup.string().required('Date of birth is required'),
    gender: Yup.string().required('Gender is required'),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,

    onSubmit: async (values) => {
      setLoading(true);
      const data = {
        invitedUserCode: relationship_id,
        activationKey: activation_key,
        first_name: values?.first_name,
        last_name: values?.last_name,
        password: values?.newPassword,
        confpassword: values?.retypeNewPassword,
        email: values?.email,
        p_email: values?.personal_email,
        cphone: values?.cphone,
        wphone: values?.wphone,
        hphone: values?.hphone,
        dob: moment(values?.dob).format('MM/DD/YYYY'),
        gender: values?.gender,
        role_id: 16,
        type: 2,
      };
      try {
        setLoading(true);

        const response = await addUpdateQuery(
          '/spouse/spouse-registration',
          data
        );
        if (response?.data?.success === 1) {
          setLoading(false);
          successToast(response?.data?.message);
          store.dispatch({ type: RESET_STORE });
          formik.resetForm();
          await login(
            response?.data?.data?.un,
            response?.data?.data?.up,
            response?.data?.data?.remember_me || 0
          );
          if (response?.success === 0) {
            setLoading(false);
            return serverErrorToast(response);
          } else if (response?.data?.ssologindata === 1) {
            setLoading(false);
            setssoPopup(true);
            setsspData(response?.data);
          } else {
            setLoading(false);
          }
        } else {
          errorToast(response?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  useEffect(() => {
    if (!_isEmpty(whithoutLoginSpouseData) && params) {
      formik.setFieldValue(
        'first_name',
        whithoutLoginSpouseData?.invitationData?.firstname
      );
      formik.setFieldValue(
        'last_name',
        whithoutLoginSpouseData?.invitationData?.lastname
      );
      formik.setFieldValue(
        'email',
        whithoutLoginSpouseData?.invitationData?.email
      );
    }
  }, [whithoutLoginSpouseData]);

  return (
    <>
      <GlobalModel
        width={547}
        openModal={ssoPopup}
        toggle={() => setssoPopup(false)}
        closeButton={true}
        title={'Note'}
      >
        <Box textAlign='center' alignItems='center'>
          <RenderHTMLText text={sspData?.text} />

          <Button
            textColor='#fff'
            type={BUTTON_TYPE.BUTTON}
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Proceed'
            radius={100}
            backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
            borderColor='var(--transparent)'
            loading={loading}
            width={245}
            height={50}
            onClick={() => {
              window.open(sspData?.link, '_blank');
            }}
          />
        </Box>
      </GlobalModel>
      <Grid container padding={{ xs: '16px', md: '36px' }}>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 6 }}>
          <CardStyled
            className=''
            backgroundColor='#F9F9F9'
            mb='0'
            maxHeight={isDesktop ? '844px' : 'auto'}
          >
            <Box overflow='auto' height={{ xs: 'auto', md: '790px' }}>
              <Box display='flex' mb={3}>
                <Image
                  src={`/images/auth/logo.svg`}
                  width={191}
                  height={41}
                  alt='Zomo health logo'
                  priority={true}
                />
              </Box>

              <form onSubmit={formik.handleSubmit}>
                {renderCard(
                  'Provider Information',
                  <Fragment>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'First Name',
                        'text',
                        'first_name',
                        true,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'Middle  Name',
                        'text',
                        'middle_name',
                        false,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'Last Name',
                        'text',
                        'last_name',
                        true,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <Input
                        formik={formik}
                        name='newPassword'
                        label='Password'
                        type='password'
                        isPassword
                        maxLength={255}
                        required
                        helperText='(minimum of 8 characters is required)'
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      <Input
                        formik={formik}
                        name='retypeNewPassword'
                        label='Re-enter Password'
                        type='password'
                        isPassword
                        maxLength={255}
                        required
                      />
                    </Grid>
                    {/* email */}
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      {/* {renderInput('Email', 'email', 'email', true, formik)} */}
                      <Input
                        formik={formik}
                        name='email'
                        label='Email'
                        type='email'
                        maxLength={255}
                        required
                      />
                    </Grid>
                    {/* Personal Email */}
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                      {renderInput(
                        'Personal Email',
                        'email',
                        'personal_email',
                        false,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'Cell Phone',
                        'number',
                        'cphone',
                        true,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'Work Phone',
                        'text',
                        'wphone',
                        false,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4, md: 4 }}>
                      {renderInput(
                        'Home Phone',
                        'text',
                        'hphone',
                        false,
                        formik
                      )}
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      {renderTextFieldStyled(
                        'dob',
                        formik,
                        'Date of Birth',
                        moment().subtract(18, 'years')
                      )}
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <GroupButtons
                        name='gender'
                        formik={formik}
                        label='Gender'
                        list={GenderList}
                        required={true}
                      />
                    </Grid>

                    <Grid
                      size={{ xs: 12 }}
                      display='flex'
                      justifyContent='center'
                      alignItems='center'
                    >
                      <Button
                        variant={BUTTON_VARIANT_TYPE.OUTLINED}
                        backgroundColor='transparent'
                        borderColor='var(--primary-button-background-color)'
                        textColor='var(--primary-button-background-color)'
                        width='66px'
                        mb={8}
                        mr={14}
                        fontSize={16}
                        weight={500}
                        text='Clear'
                        onClick={() => {
                          formik.resetForm();
                        }}
                      />
                      <Button
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        backgroundColor='var(--primary-button-background-color)'
                        borderColor='var(--primary-button-background-color)'
                        textColor='#fff'
                        width={81}
                        mb={8}
                        fontSize={16}
                        weight={500}
                        type='submit'
                        text='Submit'
                        loading={loading}
                      />
                    </Grid>
                  </Fragment>
                )}
              </form>
            </Box>
          </CardStyled>
          {isMobile && (
            <Typography textAlign='center' color='#757575' mt={'20px'}>
              {moment().format('YYYY')}© ZomoHealth.com | Privacy Policy
            </Typography>
          )}
        </Grid>
        <Grid
          size={{
            xs: 12,
            sm: 12,
            md: 12,
            lg: 6,
          }}
          display={{ xs: 'none', md: 'flex' }}
          justifyContent='center'
          alignItems='center'
        >
          <Box
            display='block'
            textAlign='center'
            width='40vw'
            maxHeight='844px'
            height='auto'
          >
            <SpouseRegistrationSVG />
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default SpouseRegistration;
