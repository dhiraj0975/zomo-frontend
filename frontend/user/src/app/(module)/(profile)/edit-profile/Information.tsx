'use client';

import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
  validPhoneNumber,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { countryList } from '@common/mocks/defaults';
import ZipPostalCodeVerification from '@/components/ZipPostalCodeVerification';
import { NAVBAR_ROUTE, ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter } from 'next/navigation';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { setProfileData } from '@/redux/slices/userProfileSlice';
import {
  getMyUserEventData,
  setTimeZonesList,
} from '@/redux/slices/commonSlice';
import { checkRole, getUpdatedFields } from '@common/helpers/defaults';
import { getUserMeta } from '@/utils/localStorage';
import { useTranslation } from '@/contexts/LangContext';

const Information = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { userRole, updateUserProfile } = useAuth();
  const router = useRouter();
  const { t } = useTranslation();
  const [zipPostalCodeVerify, setZipPostalCodeVerify] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>({
    location: NULL,
    timezone: NULL,
    cphone: EMPTY_STRING,
    wphone: EMPTY_STRING,
    wphone_ext: EMPTY_STRING,
    wmaddress: EMPTY_STRING,
    hphone: EMPTY_STRING,
    country: countryList[0],
    state: EMPTY_STRING,
    stateCode: EMPTY_STRING,
    city: EMPTY_STRING,
    zipPostalCode: EMPTY_STRING,
    address: EMPTY_STRING,
    address2: EMPTY_STRING,
  });
  const { isLoading, timeZonesList } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const [locations, setLocations] = useState<any[]>([]);
  const { profileData } = useSelector((state: RootState) => state.userProfile);

  const validationSchema = Yup.object().shape({
    cphone: Yup.string().matches(
      validPhoneNumber,
      'Please enter valid phone number'
    ),
    wphone: Yup.string().matches(
      validPhoneNumber,
      'Please enter valid phone number'
    ),
    wphone_ext: Yup.string().matches(
      validPhoneNumber,
      'Please enter valid phone extension'
    ),
    hphone: Yup.string().matches(
      validPhoneNumber,
      'Please enter valid phone number'
    ),
    wmaddress: Yup.string(),
    zipPostalCode: Yup.string().test(
      'zip-postal-code',
      'Please verify zip/postal code.',
      () => {
        return zipPostalCodeVerify;
      }
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);

      setLoading(true);
      try {
        const userUpdateData = {
          id: profileData?.id,
          location: updatedFields?.location?.id,
          timezone: updatedFields?.timezone?.timezone_name,
        };
        const userSettingsUpdateData = {
          id: profileData?.settings?.id,
          user_id: profileData?.id,
          org_id: profileData?.org_id,
          cphone: updatedFields?.cphone,
          wphone: updatedFields?.wphone,
          wphone_ext: updatedFields?.wphone_ext,
          hphone: updatedFields?.hphone,
          country: updatedFields?.country?.name,
          state: updatedFields?.stateCode,
          city: updatedFields?.city,
          zip: updatedFields?.zipPostalCode,
          address: updatedFields?.address,
          address2: updatedFields?.address2,
          wmaddress: updatedFields?.wmaddress,
        };

        const [responseUser, resUserSetting] = await Promise.all([
          addUpdateQuery('/user/update', userUpdateData, 'put'),
          addUpdateQuery(
            '/user/settings/update',
            userSettingsUpdateData,
            'put'
          ),
        ]);

        if (
          responseUser?.data?.success === 1 &&
          resUserSetting?.data?.success === 1
        ) {
          successToast(responseUser?.data?.message);
          const userData = getUserMeta();
          updateUserProfile({
            ...userData,
            location: responseUser?.data?.data?.Location?.id,
            timezone: responseUser?.data?.data?.timezone?.timezone_name,
          });
          dispatch(
            setProfileData({
              ...profileData,
              ...responseUser?.data?.data,
              settings: {
                ...profileData?.settings,
                ...resUserSetting?.data?.data,
              },
            })
          );
          if (updatedFields?.timezone) {
            dispatch(getMyUserEventData(getListQuery));
          }
        } else {
          errorToast(
            responseUser?.data?.message || resUserSetting?.data?.message
          );
        }
      } catch (error) {
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  useEffect(() => {
    if (_isEmpty(timeZonesList)) dispatch(setTimeZonesList(getListQuery));
    if (profileData?.org_id) getLocationList();
  }, [profileData, userRole]);

  const getLocationList = async () => {
    if (!_isEmpty(locations)) return;

    try {
      const response: any = await getListQuery('location/list', {
        company_id: profileData?.org_id,
      });
      if (response?.data?.success === 1) {
        const locationsData = response?.data?.data;
        if (Array.isArray(locationsData) && locationsData.length > 0) {
          setLocations(locationsData);
        }
      }
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!_isEmpty(profileData)) {
      const reInitialValues = {
        cphone: profileData?.settings?.cphone || EMPTY_STRING,
        wphone: profileData?.settings?.wphone || EMPTY_STRING,
        wphone_ext: profileData?.settings?.wphone_ext || EMPTY_STRING,
        wmaddress: profileData?.wmaddress || EMPTY_STRING,
        hphone: profileData?.settings?.hphone || EMPTY_STRING,
        country:
          _find(
            countryList,
            (list: any) =>
              list.name === profileData?.settings?.country ||
              list.id === profileData?.settings?.country
          ) || countryList[0],
        state: profileData?.settings?.state || EMPTY_STRING,
        stateCode: profileData?.settings?.statecode || EMPTY_STRING,
        city: profileData?.settings?.city || EMPTY_STRING,
        zipPostalCode: profileData?.settings?.zip || EMPTY_STRING,
        address: profileData?.settings?.address || EMPTY_STRING,
        address2: profileData?.settings?.address2 || EMPTY_STRING,
        location: profileData?.Location,
        timezone: profileData?.timezone,
      };
      setInitialValues(reInitialValues);
      setZipPostalCodeVerify(profileData?.settings?.zip ? true : false);

      setLoading(false);
    }
  }, [profileData]);

  const handleCancel = () => {
    router.push(
      checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
        ? ORG_ROUTE.DASHBOARD
        : NAVBAR_ROUTE.DASHBOARD
    );
  };

  return (
    <Form onSubmit={formik.handleSubmit} noValidate>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={2} mt={3}>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <SelectBox
              mb='0'
              formik={formik}
              name='location'
              label='Location'
              list={locations}
              optionKey='location_name'
              disableClearable={true}
              size={14}
              height={56}
            />
          </Grid>
          <Grid size={{ md: 3, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='cphone'
              type='number'
              label='Cell Phone'
              height={56}
              maxLength={10}
            />
          </Grid>
          <Grid size={{ md: 3, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='wphone'
              type='number'
              label='Work Phone Number'
              height={56}
              maxLength={10}
              required
            />
          </Grid>
          <Grid size={{ md: 3, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='wphone_ext'
              label='Work Phone Extension'
              height={56}
            />
          </Grid>
          {checkRole([ROLE.REGISTERED, ROLE.SPOUSE], userRole) && (
            <Grid
              size={{
                md: 3,
                sm: 6,
                xs: 12,
              }}
            >
              <Input
                formik={formik}
                name='wmaddress'
                label='Work Mailing Address'
                height={56}
              />
            </Grid>
          )}
          <Grid
            size={{
              md: 3,
              sm: 6,
              xs: 12,
            }}
          >
            <Input
              formik={formik}
              name='hphone'
              type='number'
              label='Home Phone'
              height={56}
              maxLength={10}
            />
          </Grid>
          <ZipPostalCodeVerification
            formik={formik}
            countryLabel='Home Country'
            stateLabel='Home State/Province'
            cityLabel='Home City'
            label='Home Zip/Postal Code'
            countryFieldName='country'
            stateFieldName='state'
            stateCodeFieldName='stateCode'
            cityFieldName='city'
            zipPostalCodeFieldName='zipPostalCode'
            countryId={formik?.values?.country?.id}
            zipPostalCodeVerify={zipPostalCodeVerify}
            setZipPostalCodeVerify={setZipPostalCodeVerify}
            required
          />
          <Grid
            size={{
              md: checkRole([ROLE.ORGANIZATION_ADMIN, ROLE.CHAMPION], userRole)
                ? 6
                : 3,
              sm: 6,
              xs: 12,
            }}
          >
            <SelectBox
              mb='0'
              formik={formik}
              name='timezone'
              label='Timezone'
              optionKey='timezone_value'
              list={timeZonesList}
              loading={isLoading}
              disableClearable={true}
            />
          </Grid>

          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='address'
              height={56}
              label='Home Address 1'
              required
            />
          </Grid>
          <Grid size={{ md: 6, sm: 6, xs: 12 }}>
            <Input
              formik={formik}
              name='address2'
              height={56}
              label='Home Address 2'
            />
          </Grid>
        </Grid>
      </Box>
      <Box mt={3} sx={{ flexGrow: 1 }}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Save Changes'
          formik={formik}
          effect='progress'
          width={119}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          text={'Cancel'}
        />
      </Box>
    </Form>
  );
};

export default Information;
