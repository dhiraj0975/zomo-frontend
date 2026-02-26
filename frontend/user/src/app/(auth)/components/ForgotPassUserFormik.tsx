'use client';

// Libraries
import { Fragment } from 'react';
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';

// Common Components
import Input from '@/components/Input/boxInput';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
  validEmail,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

import clsx from 'clsx';
import Stack from '@mui/material/Stack';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  forgotPassword,
  forgotUsername,
} from '@/redux/actions/authActions/auth';
import moment from 'moment';
import { getDateFormat } from '@common/helpers/date';
import Typography from '@mui/material/Typography';
import { useApiQueries } from '@/api';

const ForgotPassUserFormik = ({
  type,
}: {
  type: 'forgot_password' | 'forgot_username';
}) => {
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const SuccessToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const [loading, setLoading] = useState(false);

  const validationSchema = Yup.object().shape({
    email: Yup.string().when([], {
      is: () => type === 'forgot_password',
      then: (schema) =>
        schema.test('email', 'Invalid email address', function (value) {
          if (value && value.search('@') !== -1) {
            const emailPatern = validEmail;
            return emailPatern.test(value) ? true : false;
          }
          return true;
        }),
      otherwise: (schema) => schema.email('Invalid email address'),
    }),
    dob: Yup.date().nullable(), // Ensure `dob` allows null but is included in the test
    first_name: Yup.string().required('First Name is required'),
    last_name: Yup.string().required('Last Name is required'),
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      dob: NULL,
      first_name: '',
      last_name: '',
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      if (!values.email && !values.dob) {
        errorToast(
          type === 'forgot_password'
            ? 'Please enter e-mail/username or date of birth.'
            : 'Please enter e-mail or date of birth.'
        );
        setLoading(false);
        return;
      }

      const payload = {
        email: values.email || UNDEFINED,
        dob: getDateFormat(values.dob) || UNDEFINED,
        first_name: values.first_name,
        last_name: values.last_name,
      };

      const res =
        type === 'forgot_password'
          ? await forgotPassword(addUpdateQuery, payload)
          : await forgotUsername(addUpdateQuery, payload);
      if (res?.success === 1) {
        SuccessToast(res?.message);
        router.push('/login');
      } else {
        serverErrorToast(res);
      }
      formik.resetForm();
      setLoading(false);
    },
  });

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      noValidate
      width={{ xs: '100%', sm: '560px' }}
    >
      <Input
        formik={formik}
        type='text'
        name='first_name'
        value={formik.values.first_name}
        label='First Name'
        mb={'14px'}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='last_name'
        value={formik.values.last_name}
        label='Last Name'
        mb={'14px'}
        required
      />
      <Input
        formik={formik}
        type='text'
        name='email'
        value={formik.values.email}
        label={type === 'forgot_password' ? 'Email or Username' : 'Email'}
        mb={'14px'}
      />
      <Stack
        direction={'row'}
        gap={2}
        justifyContent={'center'}
        alignItems={'center'}
        mb={1.75}
      >
        <Typography
          textAlign={'center'}
          color='#1A2932'
          variant='body2'
          fontWeight={600}
        >
          Or
        </Typography>
      </Stack>

      <Input
        formik={formik}
        type='date'
        name='dob'
        value={formik.values.dob}
        label='Date Of Birth'
        maxDate={moment().subtract(18, 'years')}
        mb={'14px'}
      />
      <Stack direction={'row'} justifyContent='center' gap={isMobile ? 2 : 5}>
        <Button
          fontSize={18}
          weight={600}
          text='Back'
          onClick={() => router.push('/login')}
          radius={100}
          textColor='#00161e'
          backgroundColor='#B5CDD1'
          borderColor='#B5CDD1'
          width='100%'
          height={50}
          className={clsx(isMobile && 'block-button')}
          mt={18}
        />
        <Button
          fontSize={18}
          weight={500}
          textColor='#fff'
          type={BUTTON_TYPE.SUBMIT}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Submit'
          radius={100}
          backgroundColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
          borderColor='linear-gradient(0deg, #2A4A50 0%, #209985 100%)'
          className={clsx('animate-login', isMobile && 'block-button')}
          loading={loading}
          width={'100%'}
          height={50}
          mt={18}
        />
      </Stack>
    </Stack>
  );
};

export default ForgotPassUserFormik;
