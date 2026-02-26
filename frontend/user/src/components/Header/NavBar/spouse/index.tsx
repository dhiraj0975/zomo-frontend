'use client';

import { useFormik } from 'formik';
import { Form } from '@/styles/common';
import Input from '@/components/Input';
import { Fragment, useEffect, useState } from 'react';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Button from '@/components/Button';
import Divider from '@mui/material/Divider';
import useMediaQuery from '@mui/material/useMediaQuery';
import IconButton from '@mui/material/IconButton';
import Fade from '@mui/material/Fade';
import ActionButton from '@/components/Table/actionButton';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Grid from '@mui/material/Grid';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { EditSvg } from '@/images/module';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { dispatch, RootState, useSelector } from '@/redux/store';
import { getSpouseData } from '@/redux/slices/dashboardSlice';
import { SpouseRegistrationSvg } from './components/spouseSvg';
import styled from '@emotion/styled';
import ToolBar from '@/components/ToolBar/ToolBar';
import GlobalModel from '@/components/Modal/GlobalModel';
import * as Yup from 'yup';

const StyledBox = styled(Box)`
  position: absolute;
  right: 75px;
  max-width: 300px;
  max-height: 380px;
  // height: 100%;
  overflow: auto;
  width: 100%;
  z-index: 1;
  padding: 1.5rem 1.5rem;
`;

const SpouseModel = () => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { companySettings } = useSelector(
    (state: RootState) => state.commonSlice
  );
  const { spouseLoading, spouseMessage, spouseData } = useSelector(
    (state: RootState) => state.dashboardReducer
  );
  const { t } = useTranslation();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [loading, setLoading] = useState(false);
  const [Spouseopen, setSpouseOpen] = useState(false);
  const [filledFormShow, setFilledFormShow] = useState<any>(0);

  useEffect(() => {
    if (!spouseData) return; // Ensure spouseData exists before proceeding
    let caseValue = 4;

    switch (true) {
      case spouseData?.invitationData === null &&
        spouseData?.register === 0 &&
        !spouseData?.user:
        caseValue = 0;
        setFilledFormShow(0);
        break;

      case spouseData?.invitationData !== null && spouseData?.register === 0:
        caseValue = 1;
        setFilledFormShow(1);
        break;

      case spouseData?.register === 1 &&
        (spouseData?.user?.status === 1 || spouseData?.user?.status === 2):
        caseValue = 2;
        setFilledFormShow(2);
        break;

      case spouseData?.register === 1 && spouseData?.user?.status === 0:
        caseValue = 3;
        setFilledFormShow(3);
        break;

      default:
        setFilledFormShow(0);
    }
  }, [spouseData]);

  const isLaptop = useMediaQuery(SCREEN_SOLUTION.LAPTOP);
  const isTablate = useMediaQuery(SCREEN_SOLUTION.TABLET);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [initialValues] = useState({
    fname: '',
    lname: '',
    email: '',
  });

  useEffect(() => {
    if (!_isEmpty(spouseData)) {
      formik.setValues({
        fname: spouseData?.invitationData?.firstname || '',
        lname: spouseData?.invitationData?.lastname || '',
        email: spouseData?.invitationData?.email || '',
      });
    }
  }, [spouseData]);

  const hendleEditSpouse = () => {
    setFilledFormShow(0);
    if (!_isEmpty(spouseData)) {
      formik.setValues({
        fname: spouseData?.invitationData?.firstname || '',
        lname: spouseData?.invitationData?.lastname || '',
        email: spouseData?.invitationData?.email || '',
      });
    }
  };

  const SkeletonLoader = () => {
    return (
      <Fragment>
        {_map(new Array(6), (_, index) => (
          <Skeleton
            key={index}
            variant='rectangular'
            width={'100%'}
            height={20}
            sx={{
              borderRadius: '5px',
              marginBottom: '5px',
            }}
          />
        ))}
        <Stack direction='row' gap='10px' mt={2}>
          <Skeleton
            variant='rectangular'
            width={'50%'}
            height={40}
            sx={{
              borderRadius: '5px',
              marginBottom: '5px',
            }}
          />
          <Skeleton
            variant='rectangular'
            width={'50%'}
            height={40}
            sx={{
              borderRadius: '5px',
              marginBottom: '5px',
            }}
          />
        </Stack>
      </Fragment>
    );
  };

  const validationSchema = Yup.object().shape({
    fname: Yup.string().required('First Name is required'),
    lname: Yup.string().required('Last Name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const spouseResponse = await addUpdateQuery('/spouse/invitation', {
          id: spouseData?.id || NULL,
          user_id: user?.id,
          org_id: user?.org_id,
          firstname: values?.fname,
          lastname: values?.lname,
          email: values?.email,
          relationship_id: user?.membership_code,
        });
        if (spouseResponse?.data?.success === 1) {
          successToast(spouseResponse?.data?.message);
          setFilledFormShow(1);
          setLoading(false);
          dispatch(
            getSpouseData(getListQuery, {
              user_id: user?.id,
              org_id: user?.org_id,
              relationship_id: user?.code,
            })
          );
        } else {
          setLoading(false);
          errorToast(spouseResponse?.data?.message);
        }
      } catch (errors) {
        setLoading(false);
        return serverErrorToast(errors);
      }
    },
  });

  const handleSpouseOpen = async () => {
    dispatch(
      getSpouseData(getListQuery, {
        user_id: user?.id,
        org_id: user?.org_id,
        relationship_id: user?.code,
        type: 2,
      })
    );
    setSpouseOpen(true);
  };

  const handleLinkUnlink = async (spouseData: any) => {
    setLoading(true);
    try {
      const spouseResponse = await addUpdateQuery('/user/spouse-link-unlink', {
        id: spouseData?.user?.id,
        status: spouseData?.user?.status === 1 ? 0 : 1,
      });
      if (spouseResponse?.data?.success === 1) {
        successToast(spouseResponse?.data?.message);
        setFilledFormShow(0);
        setLoading(false);
        dispatch(
          getSpouseData(getListQuery, {
            user_id: user?.id,
            org_id: user?.org_id,
            relationship_id: user?.code,
          })
        );
      } else {
        setLoading(false);
        errorToast(spouseResponse?.data?.message);
      }
    } catch (errors) {
      setLoading(false);
      return serverErrorToast(errors);
    }
  };

  // spouse title names

  const userCompanyId = user?.org_id; // Assuming session data is available
  const spouseOption = companySettings?.spouse_option;
  const spouseDetail = spouseData?.User;

  let text = spouseOption === 1 ? 'Spouse / Domestic Partner' : 'Spouse';

  if (userCompanyId === '839') {
    text = 'Spouse/ Financially Interdependent Partners';
  }

  let currentTitle = `${text} Registration`;

  if (!spouseDetail?.id) {
    currentTitle = `${text} Registration`;
  } else if (spouseDetail?.status !== 1) {
    currentTitle = `${text} Unlinked`;
  } else {
    currentTitle = `${text} Linked`;
  }

  return (
    <Fragment>
      <Tooltip
        slots={{ transition: Fade }}
        slotProps={{
          transition: { timeout: 400 },
        }}
        title={t('Spouse')}
      >
        <IconButton
          sx={{ p: '0.5rem', width: '2.5rem', height: '2.5rem' }}
          onClick={handleSpouseOpen}
        >
          <PersonAddIcon
            style={{
              color: 'var(--icon-color)',
            }}
          />
        </IconButton>
      </Tooltip>
      <GlobalModel
        openModal={Spouseopen}
        toggle={() => setSpouseOpen(!Spouseopen)}
      >
        {filledFormShow !== 0 && (
          <ToolBar currentTitle={currentTitle} isViewall={false} />
        )}

        {loading || spouseLoading ? (
          SkeletonLoader()
        ) : filledFormShow === 0 ? (
          isLaptop || isTablate || isMobile ? (
            <Fragment>
              <ToolBar
                currentTitle={
                  companySettings?.spouse_option === 1
                    ? 'Spouse / Domestic Partner Registration'
                    : 'Spouse Registration'
                }
                isViewall={false}
              />
              <Stack
                component={'form'}
                gap={{ xs: 2, md: 3 }}
                onSubmit={formik.handleSubmit}
                noValidate
              >
                <Input
                  formik={formik}
                  type='text'
                  name='fname'
                  label='First Name'
                  required={true}
                />
                <Input
                  formik={formik}
                  type='text'
                  name='lname'
                  label='Last Name'
                  required={true}
                />
                <Input
                  formik={formik}
                  type='email'
                  name='email'
                  label='Email'
                  required={true}
                />
                <Divider />
                <Box
                  sx={{ flexGrow: 1 }}
                  textAlign={{ xs: 'center', md: 'right' }}
                >
                  <Button
                    className='outline-primary'
                    onClick={() => setFilledFormShow(1)}
                    text={'Cancel'}
                    width='42px'
                    mr={10}
                  />
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Send Invitation'
                    width={119}
                  />
                </Box>
              </Stack>
            </Fragment>
          ) : (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <SpouseRegistrationSvg />
              <StyledBox
                top={companySettings?.spouse_option === 1 ? '180px' : '190px'}
              >
                <Typography
                  variant={
                    companySettings?.spouse_option === 1 ? 'body1' : 'body2'
                  }
                  fontWeight={500}
                  mb={companySettings?.spouse_option === 1 ? '10px' : '16px'}
                  sx={{
                    color: 'black',
                    textAlign: 'center',
                  }}
                >
                  {companySettings?.spouse_option === 1
                    ? t('Spouse / Domestic Partner Registration')
                    : t('Spouse Registration')}
                </Typography>

                <Form onSubmit={formik.handleSubmit} noValidate>
                  <div>
                    <Input
                      formik={formik}
                      type='text'
                      name='fname'
                      placeHolder='First Name'
                      height={43}
                      backgroundColor='#fff'
                      radius='6px'
                      mb={20}
                      required={true}
                    />
                    <Input
                      formik={formik}
                      type='text'
                      name='lname'
                      placeHolder='Last Name'
                      backgroundColor='#fff'
                      radius='6px'
                      height={43}
                      mb={20}
                      required={true}
                    />
                    <Input
                      formik={formik}
                      type='email'
                      name='email'
                      backgroundColor='#fff'
                      radius='6px'
                      placeHolder='Email'
                      height={43}
                      mb={20}
                      required={true}
                    />
                    <Box sx={{ flexGrow: 1 }} textAlign='right'>
                      <Button
                        className='outline-primary'
                        onClick={() => {
                          setSpouseOpen(!Spouseopen), formik.resetForm();
                        }}
                        text={'Cancel'}
                        width='42px'
                        mr={10}
                      />
                      <Button
                        type={BUTTON_TYPE.SUBMIT}
                        loading={loading}
                        variant={BUTTON_VARIANT_TYPE.CONTAINED}
                        text='Send Invitation'
                        width={119}
                      />
                    </Box>
                  </div>
                </Form>
              </StyledBox>
            </Box>
          )
        ) : filledFormShow === 1 || filledFormShow === 2 ? (
          <Box>
            <Grid container spacing={2} alignItems={'center'}>
              <Grid size={{ xs: 9 }}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={500}>
                  {spouseData?.user?.status === 1
                    ? t('Successfully linked to')
                    : t('Invitation has been sent successfully to')}
                  :
                </Typography>
              </Grid>
              {spouseData?.user?.status === 1 ? null : (
                <Grid size={{ xs: 3 }} textAlign='right'>
                  <ActionButton
                    icon={<EditSvg />}
                    title='Edit'
                    mr='0'
                    onClick={() => {
                      hendleEditSpouse();
                    }}
                  />
                </Grid>
              )}
            </Grid>
            <Box marginTop={2}>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {t('Name')} :{' '}
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {filledFormShow === 2
                    ? spouseData?.user?.full_name
                    : `${spouseData?.invitationData?.firstname} ${spouseData?.invitationData?.lastname}`}
                </Typography>
              </Box>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {t('Email')} :{' '}
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {filledFormShow === 2
                    ? spouseData?.user?.email
                    : spouseData?.invitationData?.email}
                </Typography>
              </Box>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {filledFormShow === 2
                    ? t('Linked date')
                    : t('Invitation date')}{' '}
                  :
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {filledFormShow === 2
                    ? spouseData?.user?.created
                    : spouseData?.invitationData?.created}
                </Typography>
              </Box>
              {spouseData?.user?.status === 1 ? null : (
                <Box display='flex' alignItems='baseline' gap={1}>
                  <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                    {t('Status')} : {t('Pending')}
                  </Typography>
                </Box>
              )}
            </Box>
            {spouseData?.user?.status === 1 ? (
              <Stack
                direction={'row'}
                mt={3}
                justifyContent={{ xs: 'center', md: 'right' }}
                component={'form'}
                onSubmit={formik.handleSubmit}
                noValidate
              >
                <Button
                  className='outline-primary'
                  onClick={() => {
                    setSpouseOpen(!Spouseopen);
                  }}
                  text={'Close'}
                  width='42px'
                  mr={10}
                />
                {user?.role_id !== 16 ? (
                  <Button
                    type={BUTTON_TYPE.BUTTON}
                    loading={loading}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Unlink'
                    startIcon={<PowerSettingsNewIcon />}
                    width={'120px'}
                    onClick={() => handleLinkUnlink(spouseData)}
                  />
                ) : null}
              </Stack>
            ) : (
              <Stack
                direction={'row'}
                mt={3}
                justifyContent={{ xs: 'center', md: 'right' }}
                component={'form'}
                onSubmit={formik.handleSubmit}
                noValidate
              >
                <Button
                  className='outline-primary'
                  onClick={() => {
                    setSpouseOpen(!Spouseopen);
                  }}
                  text={'Close'}
                  width='42px'
                  mr={10}
                />
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Resend Invitation'
                  width={'180px'}
                />
              </Stack>
            )}
          </Box>
        ) : filledFormShow === 3 ? (
          <Stack>
            <Box marginTop={2}>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {t('Name')} :{' '}
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {spouseData?.user?.full_name}
                </Typography>
              </Box>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {t('Email')} :{' '}
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {spouseData?.user?.email}
                </Typography>
              </Box>
              <Box display='flex' alignItems='baseline' gap={1}>
                <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                  {filledFormShow === 2
                    ? t('Linked date')
                    : t('Invitation date')}{' '}
                  :
                </Typography>
                <Typography lineHeight={1.5} fontWeight={400}>
                  {spouseData?.user?.created}
                </Typography>
              </Box>
              {spouseData?.user?.status === 1 ? null : (
                <Box display='flex' alignItems='baseline' gap={1}>
                  <Typography lineHeight={1.5} variant='body1' fontWeight={400}>
                    {t('Status')} : {t('Not Active')}
                  </Typography>
                </Box>
              )}
            </Box>
            <Stack
              direction={'row'}
              gap={2}
              justifyContent={'space-between'}
              alignItems={'center'}
            >
              <Typography lineHeight={1.5} variant='body1' fontWeight={500}>
                {t('Link again')} :
              </Typography>
              <Box>
                <Button
                  className='outline-primary'
                  onClick={() => {
                    setSpouseOpen(!Spouseopen);
                  }}
                  text={'Close'}
                  width='42px'
                  mr={10}
                />
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Link'
                  startIcon={<PowerSettingsNewIcon />}
                  width={100}
                  onClick={() => handleLinkUnlink(spouseData)}
                />
              </Box>
            </Stack>
          </Stack>
        ) : (
          'Error'
        )}
      </GlobalModel>
    </Fragment>
  );
};

export default SpouseModel;
