import { Fragment, useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { renderCard } from './common';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import _get from 'lodash/get';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _reduce from 'lodash/reduce';
import * as Yup from 'yup';
import _toPairs from 'lodash/toPairs';
import Input from '@/components/Input';
import DatePicker from '@/components/DatePicker';
import ControlledCheckbox from '@/components/CheckBox';
import SelectBox from '@/components/SelectBox';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import moment from 'moment';
import {
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import { useFormik } from 'formik';
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  setFilledData,
  setFormData,
  setformType,
  setHealthCareProvider,
  setnextPageUrl,
  setSignType,
  setSteps,
  setStepsHistory,
  setUserId,
} from '@/redux/slices/WithoutloginFormSlice';
import { useRouter, useSearchParams } from 'next/navigation';

const Id = ({
  transformedList,
  formik,
  setuserVerified,
  setDisableContinue,
}: any) => {
  const { getListQuery } = useApiQueries();
  const router = useRouter();
  const errorToast = useErrorToast('error');
  const [userLoading, setUserLoading] = useState(false);
  const searchParams = useSearchParams();
  const Currentstep = searchParams.get('step');
  const serverErrorToast = useServerToast();
  const { healthCareProvider, signType, formList } = useSelector(
    (state: RootState) => state.WithoutloginFormSlice
  );

  const checkUser = async () => {
    if (formik?.values?.user_code && formik?.values?.form_type) {
      try {
        setUserLoading(true);
        const response = await getListQuery('/form/validUserCode', {
          user_code: formik?.values?.user_code,
          form_type: formik?.values?.form_type?.id,
        });
        if (response?.data?.success === 1) {
          setuserVerified(true);
          setUserLoading(false);

          dispatch(setSignType(response?.data?.data?.type));
          dispatch(
            setHealthCareProvider(`
              I confirm that I am a healthcare provider and my patient has completed a preventative visit between ${response?.data?.data?.start_date} and ${response?.data?.data?.end_date}.
            `)
          );
        } else {
          setUserLoading(false);
          setuserVerified(false);
          errorToast(response?.data?.message);
        }
      } catch (error) {
        setUserLoading(false);
        serverErrorToast(error);
      }
    }
  };

  useEffect(() => {
    if (formik.values?.form_type) {
      checkUser();
    }
    dispatch(setSteps(['ID', 'Enter', 'Done', 'Optional']));
  }, [formik?.values?.form_type]);

  useEffect(() => {
    formik.setFieldValue('hippa_relese_confirm', signType !== 1 ? 1 : 0);
    if (!_isEmpty(transformedList) && formik?.values?.form_type === NULL) {
      formik.setFieldValue('form_type', transformedList[0] || NULL);
    }
  }, [signType]);

  return (
    <Box>
      {renderCard(
        'Form Type',
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <SelectBox
              list={transformedList}
              formik={formik}
              name='form_type'
              placeHolder='--Select Category--'
              optionKey='activity_name'
              label='Select Category'
              required={true}
              mb={'0px'}
              disableClearable
            />
          </Grid>
        </Fragment>
      )}
      {renderCard(
        'Patient Information',
        <Fragment>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              label='Member ID'
              type='text'
              name='user_code'
              required
              mb={2.5}
              loading={userLoading}
              onBlur={checkUser}
            />
          </Grid>
        </Fragment>
      )}
      {renderCard(
        'Provider Information',
        <Fragment>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Input
              formik={formik}
              label='First Name'
              type='text'
              name='first_name'
              required
              mb={2.5}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Input
              formik={formik}
              label='Last Name'
              type='text'
              name='last_name'
              required
              mb={2.5}
            />
          </Grid>
          {/* Visit Date */}
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <DatePicker
              formik={formik}
              name='physician_date'
              label='Visit Date'
              marginBottom={15}
              disableFuture
              required
            />
          </Grid>
          {/* Office Phone */}
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Input
              formik={formik}
              label='Office Phone'
              placeHolder='(999) 999-9999'
              type='text'
              name='office_phone'
              mb={2.5}
            />
          </Grid>
          {/* email */}
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              label='Email'
              type='email'
              name='email'
              required
              mb={2.5}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <ControlledCheckbox
              formik={formik}
              textWrapStyle='auto'
              name='confirm_healthcare_provider'
              label={healthCareProvider}
              tooltip={false}
              labelColor='#6B7280'
              sx={{
                '& .MuiFormControlLabel-root': {
                  textTransform: 'capitalize',
                },
              }}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <Input
              formik={formik}
              label='Signature'
              type='text'
              name='signature'
              required
              mb={2.5}
            />
          </Grid>
          {signType !== 1 && (
            <Grid size={{ xs: 12 }}>
              <ControlledCheckbox
                formik={formik}
                name='hippa_relese_confirm'
                label='My Patient Has Provided A Signed HIPAA Release Of Health Information.'
                tooltip={false}
                labelColor='#6B7280'
                sx={{
                  '& .MuiFormControlLabel-root': {
                    textTransform: 'capitalize',
                  },
                }}
              />
            </Grid>
          )}
        </Fragment>
      )}
    </Box>
  );
};

export default Id;
