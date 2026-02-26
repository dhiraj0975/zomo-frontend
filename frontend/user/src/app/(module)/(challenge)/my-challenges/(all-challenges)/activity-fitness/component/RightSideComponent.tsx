'use client';

// React and State Management
import { useState } from 'react';
import { Fragment } from 'react';
import { useFormik } from 'formik';

// Components
import ChipStyled from '@/components/Chip';
import Button from '@/components/Button';
import Input from '@/components/Input';
import RenderHTMLText from '@/components/HTMLText';

// Material-UI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// API and Data Fetching
import { useApiQueries } from '@/api';

// Utils
import _map from 'lodash/map';
import _some from 'lodash/some';
import _filter from 'lodash/filter';
import _parseInt from 'lodash/parseInt';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { BUTTON_TYPE, NULL, UNDEFINED } from '@common/constants/defaults';

// Styles
import { Form } from '@/styles/common';
import styled from '@emotion/styled';
import useAuth from '@/contexts/useAuth';
import { dispatch } from '@/redux/store';
import { fetchMyChallengeWidgetsList } from '@/redux/slices/userSlices/myChallengeSlice';
import GlobalModel from '@/components/Modal/GlobalModel';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import * as Yup from 'yup';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)<{ selected?: boolean }>`
  background-color: ${({ selected }) =>
    selected
      ? 'var(--primary-button-back-opacity)'
      : 'var(--module-card-back-color)'};
  border-radius: 10px;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 191px;
  flex-direction: column;

  &:hover {
    background-color: var(--primary-button-back-opacity);
    cursor: pointer;
  }
`;

const StyledDiv = styled.div`
  background-color: var(--card-background-color);
  width: 71px;
  height: 71px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const RightSideComponent = ({ data, allData, refreshList }: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const [selectedBoxes, setSelectedBoxes] = useState<any>();
  const [lastSelectedBox, setLastSelectedBox] = useState<any>('');
  const [selectedActName, setSelectedActName] = useState<any>('');
  const [selectedActDec, setSelectedActDec] = useState<any>('');
  const { user } = useAuth();
  const [modelOpen, SetModelOpen] = useState(false);
  const [popupContent, setPopupContent] = useState('');
  const fieldDisable = allData?.challengeDetails?.challengeStatus !== 1;
  const initialValues = {
    myactivity: NULL,
  };
  const [showCompleteAlter, setShowCompleteAlter] = useState(false);

  const validationSchema = Yup.object().shape({
    myactivity: Yup.string().required(t('Please enter your activity')),
  });

  // Initialize Formik
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values: any) => {
      if (!selectedBoxes) {
        return errorToast(t('Please Select An Activity'));
      }
      setLoading(true);
      const payLoad = {
        challenge_id: allData.sc.id,
        ftns_my_entry: values?.myactivity,
        ftns_activity_id: lastSelectedBox,
        schedule_join_id: allData?.id,
        action: 'add',
        user_id: user?.id,
        org_id: user?.org_id,
        act_week_limit: allData?.data?.checkactvtylimit,
        is_act_week_limit: allData?.data?.is_checkactvtylimit,
      };
      try {
        const createResponse: any = await addUpdateQuery(
          '/challenge/schedule-challenge/add-activity',
          payLoad
        );
        if (createResponse?.data?.success === 1) {
          successToast(createResponse?.data?.message);
          formik.resetForm();
          dispatch(
            fetchMyChallengeWidgetsList(getListQuery, {
              challenge_id: allData?.sc?.id,
              user_id: user?.id,
              org_id: user?.org_id,
              show_type: 2,
              call_from: 'main',
            })
          );
          setSelectedBoxes(NULL);
          refreshList();
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        serverErrorToast(error);
      } finally {
        setLoading(false);
      }
    },
  });

  // Handle box click
  const handleBoxClick = (
    item: any,
    is_checkactvtylimit: any,
    checkactvtylimit: any
  ) => {
    if (item?.status == '1' || item?.status === 1) {
      setShowCompleteAlter(true);
      setSelectedActDec(item?.detail);
      setSelectedActName(item?.activity_name);
      setPopupContent(
        `${t('You Can Not Select Completed Activity')}: ${item?.activity_name}`
      );
      return null;
    }
    if (_parseInt(item?.status) === 0) {
      setShowCompleteAlter(false);
      if (checkactvtylimit === 'Yes' && _parseInt(is_checkactvtylimit) === 0) {
        setShowCompleteAlter(true);
        SetModelOpen(false);
        setSelectedActDec(item?.detail);
        setSelectedActName(item?.activity_name);
        setPopupContent(t(`You Can Not Select Activity For This Week`));
        return null;
      } else {
        setShowCompleteAlter(false);
        if (checkactvtylimit === 'Yes') {
          SetModelOpen(true);
          setPopupContent(
            t(
              `It looks like you're trying to enter more data than needed for this week. The data will be saved, but please double-check that it's entered for the correct week`
            )
          );
        }
      }
    }

    setSelectedActName(item?.activity_name);
    setSelectedActDec(item?.detail);

    setLastSelectedBox(item?.id);
    setSelectedBoxes(item?.id);
  };

  return (
    <Fragment>
      <GlobalModel
        openModal={modelOpen}
        toggle={() => SetModelOpen(false)}
        loading={loading}
      >
        <Typography
          fontWeight={500}
          color='var(--body-text-color)'
          textAlign={'center'}
        >
          {popupContent}
        </Typography>
        <Box mt={2} textAlign={'center'}>
          <Button
            type={BUTTON_TYPE.BUTTON}
            loading={loading}
            text='OK'
            width={90}
            height={30}
            onClick={() => SetModelOpen(false)}
          />
        </Box>
      </GlobalModel>
      <Box mb={2}>
        <Typography
          variant='h3'
          fontWeight={500}
          color='var(--body-text-color)'
        >
          {data?.name}: {data?.date}
        </Typography>
      </Box>
      <Form onSubmit={formik.handleSubmit}>
        {allData?.challengeDetails?.xdayremain === UNDEFINED ? (
          <Stack direction={{ xs: 'column', md: 'row' }} gap={2}>
            <Input
              formik={formik}
              disabled={fieldDisable}
              name='myactivity'
              placeHolder='Type here to add'
              mt={0}
              mb={0}
              width='100%'
              height='52px'
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              text='Submit'
              formik={formik}
              disabled={fieldDisable}
              effect='progress'
              width='fit-content'
              height={52}
              loading={loading}
            />
          </Stack>
        ) : (
          NULL
        )}
        <Grid container spacing={1} alignItems='baseline' mt={2} mb={2}>
          <Grid>
            <Typography fontWeight={500} color='var(--body-text-color)'>
              {t('SUGGESTIONS')}:
            </Typography>
          </Grid>
          <Grid>
            <RenderHTMLText
              sx={{
                display: 'flex',
                gap: '10px',
                color: selectedBoxes
                  ? 'var(--primary-button-background-color)'
                  : 'var(--body-text-color)',
              }}
              text={selectedActName || t('Select Any Alphabet Below')}
            />
          </Grid>
          {selectedActDec ? (
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  padding: '10px',
                  backgroundColor: 'var(--body-background-color)',
                  borderRadius: '10px',
                  marginTop: '6px',
                  '& p': {
                    marginBottom: '0px !important',
                  },
                }}
              >
                <RenderHTMLText
                  sx={{
                    display: 'flex',
                    gap: '10px',
                    color: selectedActDec
                      ? 'var(--primary-button-background-color)'
                      : 'var(--body-text-color)',
                  }}
                  text={selectedActDec}
                />
              </Box>
            </Grid>
          ) : (
            NULL
          )}
        </Grid>
      </Form>
      {showCompleteAlter ? (
        <Alert
          severity='warning'
          sx={{ mb: 2 }}
          onClose={() => setShowCompleteAlter(false)}
        >
          {/* You Can Not Select Completed Activity: {selectedActName} */}
          {popupContent}
        </Alert>
      ) : (
        NULL
      )}
      <Grid container spacing={2} columns={{ xs: 4, sm: 8, md: 12 }}>
        {_map(data?.alphabet, (item: any) => {
          return (
            <Grid size={{ xs: 2 }} key={item?.id}>
              <StyledBox
                selected={selectedBoxes === item?.id}
                onClick={() => {
                  if (fieldDisable) return;
                  handleBoxClick(
                    item,
                    allData?.data?.is_checkactvtylimit,
                    allData?.data?.checkactvtylimit
                  );
                }}
              >
                <StyledDiv>
                  <Typography
                    variant='h2'
                    fontWeight={500}
                    color='var(--body-text-color)'
                  >
                    {item?.alphabet}
                  </Typography>
                </StyledDiv>
                <ChipStyled
                  fontSize='0.625rem'
                  className={item?.status == '1' ? 'completed' : 'incomplete'}
                  label={item?.status == '1' ? t('Completed') : t('incomplete')}
                  mt={24}
                />
              </StyledBox>
            </Grid>
          );
        })}
      </Grid>
    </Fragment>
  );
};

export default RightSideComponent;
