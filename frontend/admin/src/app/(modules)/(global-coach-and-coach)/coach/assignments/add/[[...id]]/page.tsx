'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _join from 'lodash/join';
import _split from 'lodash/split';
import _includes from 'lodash/includes';
import _find from 'lodash/find';

// Common Components
import LoadingScreen from '@/components/Loader';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  validEmail,
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { coachAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { userCheckList } from '@common/mocks/users';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setTimezonesList } from '@/redux/slices/commonSlice';
import { setCoachesListRefetch } from '@/redux/slices/administrationSlice';

// API
import { useApiQueries } from '@/api';

const AddCoach = () => {
  const params = useParams<{ id: string[] }>();
  const coachId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();

  const dispatch = useDispatch();
  const { isLoading, timezonesList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const searchParams = useSearchParams();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const isEdit: any = searchParams.get('isEdit');
  useBreadcrumb('Coach', coachAdd(coachId ? 'Edit Coach' : 'Add Coach'));

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState<any>({
    firstName: EMPTY_STRING,
    middleName: EMPTY_STRING,
    lastName: EMPTY_STRING,
    email: EMPTY_STRING,
    personalEmail: EMPTY_STRING,
    cellPhone: EMPTY_STRING,
    gender: userCheckList?.gender[0],
    type: userCheckList?.type[0],
    communicationType: userCheckList?.communicationType,
    eventArea: userCheckList?.eventArea[0],
    timezone: timezonesList[0],
  });

  const setDefaultUserSettingValue = async (coachId: any) => {
    try {
      const response: any = await getOneQuery('/user/settings/get-one', {
        user_id: coachId,
      });
      if (response?.data?.success) {
        const keysToCommunicationType =
          response?.data?.data?.communication_type &&
          _split(response?.data?.data?.communication_type, ',');
        if (keysToCommunicationType) {
          const matchedCommunicationTypeObjects = _map(
            userCheckList?.communicationType,
            (item) => {
              return {
                ...item,
                isCheck: _includes(keysToCommunicationType, item.key) ? 1 : 0,
              };
            }
          );
          formik.setFieldValue(
            'communicationType',
            matchedCommunicationTypeObjects || userCheckList?.communicationType
          );
        }
        formik.setFieldValue('settingId', response?.data?.data?.id || NULL);
        formik.setFieldValue(
          'cellPhone',
          response?.data?.data?.cphone || EMPTY_STRING
        );
        formik.setFieldValue(
          'type',
          _find(userCheckList?.coachType, {
            value: response?.data?.data?.coach_type,
          }) || userCheckList?.coachType[0]
        );
        formik.setFieldValue(
          'eventArea',
          _find(userCheckList?.eventArea, {
            value: response?.data?.data?.coach_area,
          }) || userCheckList?.eventArea[0]
        );
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultUserValue = async (coachId: any) => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/user/get-one', {
        id: coachId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'firstName',
          response?.data?.data?.first_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'middleName',
          response?.data?.data?.middle_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'lastName',
          response?.data?.data?.last_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'email',
          response?.data?.data?.email || EMPTY_STRING
        );
        formik.setFieldValue(
          'personalEmail',
          response?.data?.data?.p_email || EMPTY_STRING
        );
        formik.setFieldValue(
          'gender',
          _find(userCheckList?.gender, {
            value: response?.data?.data?.gender,
          }) || userCheckList?.gender[0]
        );
        formik.setFieldValue(
          'timezone',
          response?.data?.data?.timezone || timezonesList[0]
        );
        return setDefaultUserSettingValue(coachId);
      }
      setDefaultUserSettingValue(coachId);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (coachId) setDefaultUserValue(coachId);
  }, []);

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required('First name is required.'),
    lastName: Yup.string().required('Last name is required.'),
    email: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .required('Email is required.')
      .test(
        'is-email',
        'Email cannot be the same as personal email',
        (value, context) => {
          const { personalEmail } = context.parent;
          return value !== personalEmail;
        }
      ),
    personalEmail: Yup.string()
      .matches(validEmail, 'Please enter a valid email address.')
      .test(
        'is-personal-email',
        'Personal email cannot be the same as email',
        (value, context) => {
          const { email } = context.parent;
          return value !== email;
        }
      ),
  });

  const createUserSetting = async (values: any, createdId: any) => {
    try {
      const communicationType = _join(
        _map(_filter(formik?.values?.communicationType, { isCheck: 1 }), 'key'),
        ','
      );
      const response: any = await addUpdateQuery(
        coachId ? '/user/settings/update' : '/user/settings/create',
        {
          id: values?.settingId ? values?.settingId : UNDEFINED,
          user_id: createdId,
          cphone: values?.cellPhone,
          coach_type: values?.type?.value,
          coach_area: values?.eventArea?.value,
          communication_type: communicationType,
        },
        coachId ? 'put' : UNDEFINED
      );
      if (response?.data?.success) {
        successToast(
          coachId
            ? 'User has been updated successfully.'
            : 'User has been created successfully.'
        );
        if (isEdit) {
          dispatch(setCoachesListRefetch(true));
          return router.push(
            `/administration/coaches${tableFilter?.coaches || EMPTY_STRING}`
          );
        }
        return router.push('/administration/coaches');
      }
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      let data: any = new FormData();
      if (coachId) data.append('id', coachId);
      data.append('role_id', ROLE.COACH);
      data.append('first_name', values?.firstName);
      data.append('middle_name', values?.middleName);
      data.append('last_name', values?.lastName);
      data.append('gender', values?.gender?.value);
      data.append('email', values?.email);
      data.append('status', 1);
      if (values?.personalEmail) data.append('p_email', values?.personalEmail);
      if (values?.timezone)
        data.append('timezone', values?.timezone?.timezone_name);
      try {
        const response: any = await addUpdateQuery(
          coachId ? '/user/update' : '/user/create',
          data,
          coachId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          return createUserSetting(
            values,
            response?.data?.data?.user_id || coachId
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={coachId ? 'Edit Coach' : 'Add Coach'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {coachId ? 'Edit' : 'Add'} Coach
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={coachId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    isEdit
                      ? `/administration/coaches${
                          tableFilter?.coaches || EMPTY_STRING
                        }`
                      : `/coach/assignments${
                          tableFilter?.coachAssignments || EMPTY_STRING
                        }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Grid container columnSpacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='firstName'
                label='First Name'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='middleName'
                label='Middle Name'
                marginBottom={15}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Input
                formik={formik}
                type='text'
                name='lastName'
                label='Last Name'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='email'
                label='Email'
                marginBottom={15}
                required
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 6 }}>
              <Input
                formik={formik}
                type='text'
                name='personalEmail'
                label='Personal Email'
                marginBottom={15}
              />
            </Grid>
          </Grid>
          <Input
            formik={formik}
            type='number'
            name='cellPhone'
            label='Cell Phone'
            maxLength={10}
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Gender'
            list={userCheckList?.gender}
            checked={formik?.values?.gender}
            onClick={(value: any) => formik.setFieldValue('gender', value)}
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Type'
            list={userCheckList?.type}
            checked={formik?.values?.type}
            onClick={(value: any) => formik.setFieldValue('type', value)}
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Event Area'
            list={userCheckList?.eventArea}
            checked={formik?.values?.eventArea}
            onClick={(value: any) => formik.setFieldValue('eventArea', value)}
            marginBottom={2}
          />
          <CheckBoxGroupButtons
            label='Communication Type'
            list={formik?.values?.communicationType}
            onClick={(newList: any) =>
              formik.setFieldValue('communicationType', newList)
            }
            marginBottom={2}
          />
          <SelectBox
            list={timezonesList}
            formik={formik}
            name='timezone'
            label='Timezone'
            placeHolder='-Select Timezone-'
            onDropdownOpen={() => dispatch(setTimezonesList(getListQuery))}
            optionKey='timezone_name'
            loading={isLoading === 'timezones'}
            disableClearable
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddCoach,
  modulesAccess?.globalCoachAndCoach?.coachAssignmentsList?.add
);
