'use client';
import React, { Fragment, useState } from 'react';
import Input from '@/components/Input/index';
import Button from '@/components/Button';
import _map from 'lodash/map';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { trackersMeasurement } from '@common/mocks/defaults';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import GroupButtons from '@/components/RadioButton';
import TextFieldStyled from '@/components/DatePicker';
import { BodyFatChart } from './recordTableData';
import { useTranslation } from '@/contexts/LangContext';
import { useFormik } from 'formik';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import moment from 'moment';
import CardStyled from '@/components/Card';
import styled from '@emotion/styled';
import { RootState } from '@/redux/store';
import { useSelector } from 'react-redux';
import FloatInput from '@/components/Input/floatInput';
import {
  FemaleBackBodySvg,
  FeMaleBodySvg,
  FemaleFrontBodySvg,
  MaleBackBodySvg,
  MaleBodySvg,
  MaleFrontBodySvg,
} from './bodySvgs';
import { useRouter } from 'next/navigation';
import { EditSvg } from '@/images/module';

const CustomCard = styled(CardStyled)`
  border-top-left-radius: 8px !important;
  border-bottom-left-radius: 8px !important;
  border-top-right-radius: 0px !important;
  border-bottom-right-radius: 0px !important;
`;

const CustomCard2 = styled(CardStyled)`
  border-top-left-radius: 0px !important;
`;

const MeasurementAllForm: any = ({
  Tabtype,
  bodyFeedList,
  refreshList,
  bodyFeedListLoading,
}: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const isTablet = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const isTabLap = isTablet || isLaptop;
  const router = useRouter();
  const [bodyPart, setBodyPart] = useState<any>({
    chest: NULL,
    midaxia: NULL,
    suprailiac: NULL,
    abdominal: NULL,
    thigh: NULL,
    subscapular: NULL,
    tricep: NULL,
  });

  const { profileData, profileLoading } = useSelector(
    (state: RootState) => state.userProfile
  );
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const userMetaDob = localStorage.getItem('dob') || user?.dob;
  const userAge = userMetaDob ? moment().diff(userMetaDob, 'years') : NULL;

  const initialValues = {
    age: userAge,
    weight: NULL,
    date: moment(),
    chest: NULL,
    midaxia: NULL,
    suprailiac: NULL,
    abdominal: NULL,
    thigh: NULL,
    subscapular: NULL,
    tricep: NULL,
    measurementunit: trackersMeasurement?.[0]?.value,
    TrackersAgejp3: NULL,
    TrackersWeightjp3: NULL,
    added_date: NULL,
  };
  const validationSchema = Yup.object().shape({
    age: Yup.number()
      .typeError(t('Age must be a number'))
      .required(t('Age is required'))
      .integer(t('Age must be a number')),
    weight: Yup.number().required(t('Weight is required')),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    onSubmit: async (values: any) => {
      if (values?.age === '00') {
        return errorToast(t('Please fill the age field'));
      }
      setLoading(true);
      if (Tabtype === 3) {
        if (!bodyPart?.abdominal || !bodyPart?.chest || !bodyPart?.thigh) {
          setLoading(false);
          return errorToast(t('Please fill all the body fields'));
        }
      } else if (Tabtype === 7) {
        if (
          !bodyPart?.abdominal ||
          !bodyPart?.chest ||
          !bodyPart?.thigh ||
          !bodyPart?.midaxia ||
          !bodyPart?.subscapular ||
          !bodyPart?.suprailiac ||
          !bodyPart?.tricep
        ) {
          setLoading(false);
          return errorToast(t('Please fill all the body fields'));
        }
      }
      try {
        const createBodyFeed: any = await addUpdateQuery(
          'tracker/body-feeds/create',
          {
            user_id: user?.id,
            org_id: user?.org_id,
            userName: user?.full_name,
            age: values?.age,
            weight: values?.weight,
            date: values?.date
              ? moment(values?.date).format('YYYY-MM-DD')
              : moment().format('YYYY-MM-DD'),
            measurementUnit: values?.measurementunit,
            chest: values?.chest,
            midaxillary: values?.midaxia,
            suprailiac: values?.suprailiac,
            abdominal: values?.abdominal,
            thigh: values?.thigh,
            subscapular: values?.subscapular,
            tricep: values?.tricep,
            method: Tabtype,
          }
        );
        if (createBodyFeed?.data?.success === 1) {
          successToast(createBodyFeed?.data?.message);
          formik.resetForm();
          refreshList();
          setLoading(false);
          formik.resetForm({ values: initialValues });
          setBodyPart({
            chest: NULL,
            midaxia: NULL,
            suprailiac: NULL,
            abdominal: NULL,
            thigh: NULL,
            subscapular: NULL,
            tricep: NULL,
          });
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const handleCancel = () => {
    formik.resetForm();
    setLoading(false);
  };

  const handleChestChange = (field: any, value: any) => {
    setBodyPart({ ...bodyPart, [field]: value });
  };

  const renderValidationSection = () => {
    return (
      <Stack
        direction={'column'}
        justifyContent={'end'}
        alignItems={'end'}
        gap={{ xs: 1, sm: 1.75 }}
        position={{ xs: 'unset', sm: 'absolute' }}
        top={20}
        right={20}
      >
        <Typography
          variant='caption'
          fontWeight={'500'}
          color={'var(--error-text-color)'}
        >
          {t(`Please fill the measurements in mm`)}
        </Typography>
        <Button
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Edit Avatar'
          width={'fit-content'}
          startIcon={<EditSvg />}
          onClick={() => {
            router.push('/edit-profile/edit-avatar?from=measurements');
          }}
        />
      </Stack>
    );
  };

  const renderSubmitSection = () => {
    return (
      <Box
        sx={{ flexGrow: 1 }}
        position={{ xs: 'unset', sm: 'absolute' }}
        bottom={20}
        right={20}
      >
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Add Log'
          formik={formik}
          effect='progress'
          width={45}
          mr={10}
        />
        <Button
          className='outline-primary'
          onClick={handleCancel}
          width={'79px'}
          text='Clear' //https://linear.app/zomo-health/issue/ZOMO-1674/15-tracker-measurement-text-issue-log-issue-button-change
        />
      </Box>
    );
  };

  const renderFloatInput = () => {
    return (
      <Fragment>
        <FloatInput
          formik={formik}
          name='chest'
          type='number'
          left={isMobile ? '-20px' : isTabLap ? '55px' : '80px'}
          top={isMobile ? '90px' : isTabLap ? '185px' : '215px'}
          height={isMobile ? '25px' : '30px'}
          minwidth={isMobile ? '85px' : '100px'}
          placeHolder='Chest'
          onChange={(value: any) => handleChestChange('chest', value)} // Handle changes
        />
        {Tabtype !== 3 && (
          <FloatInput
            formik={formik}
            name='midaxia'
            type='number'
            left={isMobile ? '-25px' : isTabLap ? '30px' : '60px'}
            top={isMobile ? '125px' : isTabLap ? '220px' : '278px'}
            placeHolder='Midaxillary'
            onChange={(value: any) => handleChestChange('midaxia', value)} // Handle changes
            height={isMobile ? '25px' : '30px'}
            minwidth={isMobile ? '110px' : '135px'}
          />
        )}
        {Tabtype !== 3 && (
          <FloatInput
            formik={formik}
            name='suprailiac'
            type='number'
            left={isMobile ? '-25px' : isTabLap ? '35px' : '50px'}
            top={isMobile ? '165px' : isTabLap ? '255px' : '330px'}
            placeHolder='Suprailiac'
            height={isMobile ? '25px' : '30px'}
            minwidth={isMobile ? '105px' : '130px'}
            onChange={(value: any) => handleChestChange('suprailiac', value)} // Handle changes
          />
        )}

        <FloatInput
          formik={formik}
          name='abdominal'
          type='number'
          left={isMobile ? '95px' : isTabLap ? '175px' : '200px'}
          top={isMobile ? '170px' : isTabLap ? '295px' : '335px'}
          placeHolder='Abdominal'
          height={isMobile ? '25px' : '30px'}
          minwidth={isMobile ? '105px' : '135px'}
          onChange={(value: any) => handleChestChange('abdominal', value)} // Handle changes
          icon={false} // Hide icon for this input
          showStartIcon={true}
        />
        <FloatInput
          formik={formik}
          name='thigh'
          type='number'
          left={isMobile ? '100px' : isTabLap ? '200px' : '215px'}
          top={isMobile ? '235px' : isTabLap ? '375px' : '435px'}
          placeHolder='Thigh'
          onChange={(value: any) => handleChestChange('thigh', value)} // Handle changes
          height={isMobile ? '25px' : '30px'}
          minwidth={isMobile ? '90px' : '100px'}
          icon={false} // Hide icon for this input
          showStartIcon={true}
        />
        {Tabtype !== 3 && (
          <FloatInput
            formik={formik}
            name='subscapular'
            type='number'
            left={isMobile ? '-40px' : isTabLap ? '250px' : '310px'}
            top={isMobile ? '455px' : isTabLap ? '180px' : '215px'}
            placeHolder='Subscapular'
            height={isMobile ? '25px' : '30px'}
            minwidth={isMobile ? '120px' : '150px'}
            onChange={(value: any) => handleChestChange('subscapular', value)} // Handle changes
          />
        )}
        {Tabtype !== 3 && (
          <FloatInput
            formik={formik}
            name='tricep'
            type='number'
            left={isMobile ? '140px' : isTabLap ? '500px' : '570px'}
            top={isMobile ? '475px' : isTabLap ? '200px' : '240px'}
            placeHolder='Tricep'
            height={isMobile ? '25px' : '30px'}
            minwidth={isMobile ? '80px' : '105px'}
            onChange={(value: any) => handleChestChange('tricep', value)} // Handle changes
            icon={false} // Hide icon for this input
            showStartIcon={true}
          />
        )}
      </Fragment>
    );
  };

  return (
    <Grid
      component={'form'}
      container
      spacing={{ xs: 2, md: 0 }}
      onSubmit={formik.handleSubmit}
      noValidate
    >
      <Grid size={{ xs: 12, md: 4 }}>
        <CustomCard
          mb='0'
          IncardTitle={'Add New'}
          IncardTitleColor='var(--theme-color)'
          backgroundColor='var(--module-card-back-color)'
          boxShadow='none'
        >
          <Stack gap={{ xs: 1.5, md: 2 }} mt={{ xs: 2, md: 3 }}>
            <Input
              formik={formik}
              name='age'
              type='number'
              label='Age'
              height={56}
            />
            <Input
              formik={formik}
              name='weight'
              type='number'
              label='Weight'
              height={56}
            />
            <TextFieldStyled
              formik={formik}
              name='date'
              label='Select Date'
              disableFuture={true}
            />
            <GroupButtons
              name='measurementunit'
              formik={formik}
              fontWeight={500}
              textColor='var(--card-text-color)'
              label={'Weight Measurement'}
              list={trackersMeasurement}
            />
          </Stack>
        </CustomCard>

        <Stack marginRight={{ xs: 0, md: 3 }}>
          <BodyFatChart
            data={bodyFeedList}
            bodyFeedListLoading={bodyFeedListLoading}
          />
        </Stack>
      </Grid>

      <Grid size={{ xs: 12, md: 8 }} position='relative'>
        <CustomCard2
          height='100%'
          backgroundColor='var(--module-card-back-color)'
          boxShadow='none'
          p={isMobile ? '20px' : '0'}
          mb='0'
        >
          {profileLoading ? (
            <Skeleton variant='rounded' width={'100%'} height={'100%'} />
          ) : (
            <Stack
              width={{ xs: '100%', sm: '600px', lg: '700px' }}
              height={{ xs: '100%', sm: '600px', lg: '700px' }}
            >
              {isMobile && renderValidationSection()}
              {!isMobile && renderValidationSection()}
              {!isMobile && renderSubmitSection()}
              {!isMobile && renderFloatInput()}
              {profileData?.settings?.avatar_gender === 1 ||
              user?.gender == 'male' ? (
                isMobile ? (
                  <Stack
                    direction={'column'}
                    my={1.75}
                    mx={'auto'}
                    sx={{
                      position: 'relative',
                      width: 'fit-content',
                      '.mobile-svg': {
                        width: '180px',
                        height: '370px',
                      },
                    }}
                  >
                    {isMobile && renderFloatInput()}
                    <MaleFrontBodySvg
                      skinColor={profileData?.settings?.avatar_skin_tone}
                      hairColor={profileData?.settings?.avatar_hair_color}
                      shirtColor={profileData?.settings?.avatar_tshirt_color}
                      accessoriesColor={
                        profileData?.settings?.avatar_accessories_color
                      }
                      bgColor={profileData?.settings?.avatar_background_color}
                    />
                    {Tabtype !== 3 && (
                      <MaleBackBodySvg
                        skinColor={profileData?.settings?.avatar_skin_tone}
                        hairColor={profileData?.settings?.avatar_hair_color}
                        shirtColor={profileData?.settings?.avatar_tshirt_color}
                        accessoriesColor={
                          profileData?.settings?.avatar_accessories_color
                        }
                        bgColor={profileData?.settings?.avatar_background_color}
                      />
                    )}
                  </Stack>
                ) : (
                  <Box
                    sx={{
                      svg: {
                        width: '100%',
                        height: '100%',
                      },
                    }}
                  >
                    <MaleBodySvg
                      skinColor={profileData?.settings?.avatar_skin_tone}
                      hairColor={profileData?.settings?.avatar_hair_color}
                      shirtColor={profileData?.settings?.avatar_tshirt_color}
                      accessoriesColor={
                        profileData?.settings?.avatar_accessories_color
                      }
                      bgColor={profileData?.settings?.avatar_background_color}
                    />
                  </Box>
                )
              ) : isMobile ? (
                <Stack
                  direction={'column'}
                  my={1.75}
                  mx={'auto'}
                  sx={{
                    position: 'relative',
                    width: 'fit-content',
                    '.mobile-svg': {
                      width: '180px',
                      height: '370px',
                    },
                  }}
                >
                  {isMobile && renderFloatInput()}
                  <FemaleFrontBodySvg
                    skinColor={profileData?.settings?.avatar_skin_tone}
                    hairColor={profileData?.settings?.avatar_hair_color}
                    shirtColor={profileData?.settings?.avatar_tshirt_color}
                    accessoriesColor={
                      profileData?.settings?.avatar_accessories_color
                    }
                    bgColor={profileData?.settings?.avatar_background_color}
                  />
                  {Tabtype !== 3 && (
                    <FemaleBackBodySvg
                      skinColor={profileData?.settings?.avatar_skin_tone}
                      hairColor={profileData?.settings?.avatar_hair_color}
                      shirtColor={profileData?.settings?.avatar_tshirt_color}
                      accessoriesColor={
                        profileData?.settings?.avatar_accessories_color
                      }
                      bgColor={profileData?.settings?.avatar_background_color}
                    />
                  )}
                </Stack>
              ) : (
                <Box
                  sx={{
                    svg: {
                      width: '100%',
                      height: '100%',
                    },
                  }}
                >
                  <FeMaleBodySvg
                    skinColor={profileData?.settings?.avatar_skin_tone}
                    hairColor={profileData?.settings?.avatar_hair_color}
                    shirtColor={profileData?.settings?.avatar_tshirt_color}
                    accessoriesColor={
                      profileData?.settings?.avatar_accessories_color
                    }
                    bgColor={profileData?.settings?.avatar_background_color}
                  />
                </Box>
              )}
              {isMobile && renderSubmitSection()}
            </Stack>
          )}
        </CustomCard2>
      </Grid>
    </Grid>
  );
};

export default MeasurementAllForm;
