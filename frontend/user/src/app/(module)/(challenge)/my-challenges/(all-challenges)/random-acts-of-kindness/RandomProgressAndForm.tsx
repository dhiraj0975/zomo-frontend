// Libraries
import { Fragment, useState } from 'react';
import Image from 'next/image';
import styled from '@emotion/styled';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _some from 'lodash/some';
import _find from 'lodash/find';

// Third-party Libraries
import * as Yup from 'yup';
import { useFormik } from 'formik';
import moment from 'moment';

// Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import Stack from '@mui/system/Stack';

// Common Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import ModalStyled from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import TextAreaField from '@/components/TextArea';
import TextFieldStyled from '@/components/DatePicker';

// Styles
import { Form } from '@/styles/common';

// Utils
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { WinnerIcon } from '@/images/icons/input';
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import Badge from '@mui/material/Badge';
import EventIcon from '@mui/icons-material/Event';
import { setDatePickerFormat } from '@common/helpers/date';
import ActionButton from '@/components/Table/actionButton';

const StyledBox = styled(Box)`
  padding: 1rem;
  height: 100%;
  background-color: var(--module-card-back-color);
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

const CustomBadge = styled(Badge)`
  .MuiBadge-badge {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background-color: #fff;
    box-shadow: 0px 4px 4px 0px #00000040;
    left: 8%;
    top: 8%;
    font-size: 14px;
    color: var(--theme-color);
    white-space: nowrap;
  }
`;

const StyledBox1 = styled(Box)`
  position: absolute;
  top: 20%;
  z-index: 10000;
  left: 50%;
  transform: translate(-50%, -50%);

  .MuiPaper-root {
    background-color: transparent !important;
  }
`;

const StyledBox2 = styled(Box)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  background-color: var(--body-background-color);
  min-height: 200px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0px 0px 10px 0px #0000001a;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const RandomProgressAndForm = ({
  data,
  refreshList,
  getHistoryData,
  page,
  limit,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [successModel, setsuccessModel] = useState(false);
  const [tokenSendMessage, setTokenSendMessage] = useState(
    t('Thank you! Your token have been send')
  );
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const fieldDisable = data?.challengeDetails?.challengeStatus !== 1;
  const TokenMockData = [
    {
      id: 1,
      title: data?.data?.MyTotalEarnTokensText,
      tokenNumber: data?.data?.MyTotalEarnTokens,
    },
    {
      id: 2,
      title: data?.data?.MyTotalGivenTokensText,
      tokenNumber: data?.data?.MyTotalGivenTokens,
    },
    {
      id: 3,
      title: data?.data?.TotalLeftTokensText,
      tokenNumber: data?.data?.TotalLeftTokens,
    },
  ];

  const initialValues = {
    selectdate: moment(),
    member: NULL,
    message: EMPTY_STRING,
  };

  const validationSchema = Yup.object({
    selectdate: Yup.string().required(t('Select Date is required')),
    member: Yup.object()
      .required(t('Member is required'))
      .shape({
        id: Yup.string().required(t('Member is required')),
      }),
    message: Yup.string().when([], {
      is: () => data?.sc?.hide_comment === 1 && data?.sc?.comment === 1,
      then: (schema) => schema.required(t('Comment is required.')),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  // Set up Formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      setLoading(true);
      const playdata = {
        user_id: user?.id,
        org_id: user?.org_id,
        to_user_id: values?.member?.id,
        schedule_id: data?.sc?.id,
        team_id:
          data?.sc?.team === 1 ? data?.data?.myTeamDetails?.id : undefined,
        token_number: 1,
        load_type: data?.sc?.requirement_base_on === 0 ? 'given' : 'earn',
        submission_date:
          moment(values.selectdate).format('YYYY-MM-DD') +
            ' ' +
            moment().format('HH:mm:ss') || NULL,

        comment: data?.sc?.hide_comment === 1 ? values?.message : undefined,
        status: 1,
      };

      try {
        const response = await addUpdateQuery('/challenge/tokens/create', {
          ...playdata,
        });

        if (response?.data?.success === 1) {
          successToast(response?.data?.message);
          setTokenSendMessage(response?.data?.message);
          setsuccessModel(true);
          getHistoryData(1, 'given', 6);
          setLoading(false);
          formik.resetForm();
        } else {
          formik.resetForm();
          errorToast(response?.data?.message);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      }
    },
  });

  const searchUser = async (search: any) => {
    if (search.length >= 3) {
      setUserLoading(true);
      try {
        const payload: {
          schedule_id: any;
          is_team: any;
          search: string;
          team_id?: any;
          search_for: string;
        } = {
          schedule_id: data?.sc?.id,
          is_team: data?.sc?.team === 1 ? 'yes' : 'no',
          search: search,
          search_for: 'send search',
        };

        if (data?.sc?.team === 1) {
          payload.team_id = data?.data?.myTeamDetails?.id;
        }

        const response = await getListQuery(
          '/challenge/schedule-challenge/search-user',
          payload
        );

        if (response?.data?.success === 1) {
          setUserLoading(false);
          setUsers(response?.data?.data);
        } else {
          serverErrorToast(response);
        }
      } catch (error) {
        setUserLoading(false);
        serverErrorToast(error);
      }
    }
  };

  const userIndex = _find(
    data?.data?.challengeMembers,
    (users: any) => users?.user_id === user?.id
  );

  const userRank = userIndex?.ranking || 0;

  return (
    <Fragment>
      <CardStyled IncardTitle='Your Progress' mb='0px' height='100%'>
        <Grid container spacing={2} mt={1.2}>
          <Grid size={{ xs: 12 }}>
            <Stack spacing={2} direction='row' mt={2}>
              <CustomBadge
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                badgeContent={userRank === 1 ? <WinnerIcon /> : userRank}
              >
                <FallbackImage
                  src={user?.profile_image}
                  alt='progress'
                  width={82}
                  height={82}
                  className='image-border-radius-50'
                  fallbackSrc={'/images/logo/company/avatar_0001.png'}
                  fallbackSrcSize={{ width: 82, height: 82 }}
                />
              </CustomBadge>

              <Box>
                <Typography variant='h2' fontWeight={500} mt={'14px'}>
                  {user?.full_name}
                </Typography>
                {data?.joinDate && (
                  <Stack alignItems='center' direction='row' gap={0.8}>
                    <EventIcon
                      sx={{
                        color: 'var(--light-color)',
                        fontSize: '1.125rem',
                      }}
                    />

                    <Typography
                      color='var(--light-color)'
                      fontWeight={400}
                      mt={0.5}
                      fontSize='0.875rem'
                    >
                      {data?.joinDate}
                    </Typography>
                  </Stack>
                )}
              </Box>
            </Stack>
          </Grid>
          {_map(TokenMockData, (item, index) => {
            return (
              <Grid size={{ xs: 6, sm: 6, md: 4 }} key={index}>
                <StyledBox>
                  <Typography
                    fontSize='1rem'
                    fontWeight={400}
                    color='var(--theme-color)'
                  >
                    {item?.title}
                  </Typography>

                  <Stack
                    alignItems='center'
                    direction='row'
                    gap={{ xs: 0.5, md: 1 }}
                    mt={{ xs: 1, md: 1.5 }}
                  >
                    <Box
                      width={50}
                      height={50}
                      display='flex'
                      alignItems='center'
                      justifyContent='center'
                    >
                      <Image
                        src='/images/icons/Token.gif'
                        alt='Coin Icon'
                        width={100}
                        unoptimized
                        height={100}
                      />
                    </Box>
                    <Typography
                      fontSize='1.25rem'
                      color='var(--module-card-light-text-color)'
                    >
                      {`x ${item?.tokenNumber}`}
                    </Typography>
                  </Stack>
                </StyledBox>
              </Grid>
            );
          })}
        </Grid>
        <Typography
          variant='h3'
          fontWeight={500}
          color='var(--text-color)'
          mt={{ xs: 2, md: 3 }}
          mb={{ xs: 1, md: 2 }}
        >
          {t('Who would you like to send a token to today')}?
        </Typography>
        <Form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2} columns={{ xs: 6, sm: 6, md: 12 }}>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4.2 }}>
              <Typography
                fontWeight={500}
                color='var(--text-color)'
                mb={1.5}
                whiteSpace='nowrap'
              >
                {t('Select Submission Date')}
              </Typography>
              <TextFieldStyled
                label='Select Date'
                name='selectdate'
                disableFuture={true}
                disableClearable
                required
                minDate={setDatePickerFormat(data?.challengeDetails?.sdate)}
                formik={formik}
                disabled={fieldDisable}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 7.8 }}>
              <Typography fontWeight={500} color='var(--text-color)' mb={1.5}>
                {t('Send a token to')}{' '}
                <Box
                  component={'span'}
                  sx={{ color: 'var(--error-text-color)' }}
                >
                  *
                </Box>
              </Typography>
              <SelectBox
                list={users || []}
                loading={userLoading}
                formik={formik}
                name='member'
                label='Search for User (by name, ID, or email)'
                placeHolder='Search for User (by name, ID, or email)'
                inputOnChange={searchUser}
                optionKey='name'
                mb={'0'}
                height={56}
                reFetchSearchList
                disableClearable
                required
                disabled={fieldDisable}
                customFilterOptions={(options: any, state: any) => {
                  const input = (state?.inputValue || '')
                    ?.replace(/\s+/g, '')
                    ?.toLowerCase();

                  return _filter(options, (option) => {
                    return _some(['name', 'email', 'code'], (key) => {
                      const field = (option?.[key] || '')
                        ?.replace(/\s+/g, '')
                        ?.toLowerCase();
                      return _includes(field, input);
                    });
                  });
                }}
              />
            </Grid>
            {data?.sc?.hide_comment === 1 && (
              <Grid size={{ xs: 12 }}>
                <Typography fontWeight={500} color='var(--text-color)' mb={2}>
                  {t('Comment')}{' '}
                  {data?.sc?.comment === 1 && (
                    <Box
                      component={'span'}
                      sx={{ color: 'var(--error-text-color)' }}
                    >
                      *
                    </Box>
                  )}
                </Typography>
                <FormControl sx={{ width: '100%' }}>
                  <TextAreaField
                    formik={formik}
                    placeHolder='Comment'
                    label='Message'
                    name='message'
                    disabled={fieldDisable}
                  />
                </FormControl>
              </Grid>
            )}
            <Grid size={{ xs: 12 }}>
              <FormControl sx={{ mb: 1.5, flexDirection: 'row' }}>
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  loading={loading}
                  text='Send Tokens'
                  formik={formik}
                  effect='progress'
                  width={119}
                  disabled={fieldDisable}
                />
              </FormControl>
            </Grid>
          </Grid>
        </Form>
      </CardStyled>
      <ModalStyled
        width={500}
        open={successModel}
        onClose={() => {
          refreshList();
          setsuccessModel(false);
        }}
        backgroundColor='transparent'
        boxShadow='none'
        backgroundImage='none'
      >
        <Box
          minHeight={450}
          position='relative'
          sx={{
            '.actions-icon': {
              position: 'absolute',
              right: '20px',
              top: '100px',
              zIndex: 2,
            },
          }}
        >
          <ActionButton
            icon={<CloseIcon />}
            title='Close'
            onClick={() => {
              refreshList();
              setsuccessModel(false);
            }}
            mr='0'
          />
          <StyledBox1>
            <Image
              src='/images/icons/Token.gif'
              alt='Coin Icon'
              width={250}
              unoptimized
              height={250}
            />
          </StyledBox1>
          <StyledBox2>
            <Typography
              fontSize='1.25rem'
              textAlign='center'
              fontWeight={500}
              mt={8}
            >
              {tokenSendMessage}
            </Typography>

            <Typography fontSize='3.5rem' fontWeight={500} textAlign='center'>
              1 {t('Token')}
            </Typography>
            <Box mt={1}>
              <Button
                className='outline-primary'
                text='Send more tokens'
                onClick={() => {
                  refreshList();
                  setsuccessModel(false);
                }}
                width='fit-content'
              />
            </Box>
          </StyledBox2>
        </Box>
      </ModalStyled>
    </Fragment>
  );
};

export default RandomProgressAndForm;
