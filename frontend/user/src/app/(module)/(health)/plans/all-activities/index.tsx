'use client';

// React
import React, { useEffect, useRef, useState } from 'react';

// Next.js
import { useParams } from 'next/navigation';

// MUI Components
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';

// Third-party Libraries
import styled from '@emotion/styled';
import _forEach from 'lodash/forEach';
import _map from 'lodash/map';

// Contexts and Hooks
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import { dispatch } from '@/redux/store';
import { setActivitiesVisible } from '@/redux/slices/myPlanSlice';

// Components
import DiologPopup from '@/components/Dialog';
import RenderHTMLText from '@/components/HTMLText';

// Constants and Assets
import { NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import { BackIconSVG } from '@/images/module';

// Local Modules
import {
  ActivityTrackerDetails,
  AssessmentsDetails,
  ChallengeDetails,
  EventDetail,
  FitnessvideoDetails,
  ForminstructionsDetails,
  MyActivityLinkButton,
  QuicklinkDetails,
  QuizDetails,
  SuccessModel,
  VideoModel,
} from './common';
import EmotionalwellbeingDetails from './EmotionalwellbeingDetails';
import FoodsDetails from './FoodsDetails';
import OtherActivityDetails from './OtherActivityDetails';
import StepsDetails from './StepsDetails';
import UploadActivityDetails from './UploadActivityDetails';
import WaterDetails from './WaterDetails';

interface AllActivitiesProps {
  ActName: any;
  category_status: number;
  myActivityData: any;
  getplans: any;
  handleBackButtonClick: any;
  id: number;
}

const Text = styled(Box)`
  div {
    display: inline-block;
  }
  p {
    /* line-height: 30px; */
    margin: 0;
  }

  span p {
    display: contents;
    margin: 0 !important;
  }
`;
const StatusIconWrapper = styled(Stack)`
  .icon-complete {
    font-size: 2rem;
    color: var(--progress-bar-color);
  }

  .icon-incomplete {
    font-size: 2rem;
    color: var(--body-text-color);
  }
`;
const BoxStyle = styled(Box)`
  margin-bottom: 1rem;

  .btn {
    background-color: var(--primary-button-background-color) !important;
    color: var(--primary-button-text-color) !important;
    padding: 12px !important;
    border-radius: 5px !important;
    font-size: 1rem;
    min-width: 100px;
    margin: 5px 0px;
    display: inline-block;
    &:hover {
      text-decoration: none !important;
    }
  }

  button {
    margin-top: 5px !important;
    background-color: var(--primary-button-background-color);
    color: var(--primary-button-text-color);
    padding: 12px;
    border-radius: 5px;
    font-size: 1rem;
    min-width: 100px;
    line-height: 21px;
    margin: 5px 0px;
    border: none;
    font-weight: 400;
    font-family: unset;
    cursor: pointer;
    &:hover {
      text-decoration: none !important;
    }
  }

  p {
    font-style: normal;
    font-variant-ligatures: normal;
    font-variant-caps: normal;
    font-variant-numeric: normal;
    font-variant-east-asian: normal;
    font-weight: normal !important;
    font-stretch: normal;
    font-size: 13px;
    line-height: 21px;
    letter-spacing: 0px;
    color: var(--placeholder-text-color);
    word-break: normal;
  }
`;

const AllActivities: React.FC<AllActivitiesProps> = ({
  ActName,
  category_status,
  myActivityData,
  getplans,
  handleBackButtonClick,
  id,
}) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const [modelopen, setModelOpen] = useState(false);
  const [secondPopup, setSecondPopup] = useState(false);
  const [sucssesModelOpen, setSucssesModelOpen] = useState(false);
  const [link, setLink] = useState('');
  const [acname, setAcname] = useState('');
  const [width, setWidth] = useState(600);
  const [loading, setLoading] = useState(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [markComplete, setMarkComplete] = useState(false);
  const params = useParams<any>();
  // const id = !params?.id ? NULL : parseInt(params?.id as string);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const contentRef = useRef(null);
  const { user } = useAuth();

  const handleMarkComplete = async () => {
    if (markComplete === false) {
      setLoading(true);
      try {
        const payload = {
          plan_id: id,
          custom_id: String(myActivityData?.maa?.activity_id),
          activity_id: String(myActivityData?.activity_id),
          type: ActName?.type,
          user_id: user?.id,
          org_id: user?.org_id,
        };

        const response: any = await addUpdateQuery(
          '/my-plan/complete-activity/create',
          payload
        );
        if (response?.data?.success == 1) {
          setLoading(false);
          dispatch(setActivitiesVisible(true));
          setMarkComplete(true);
        } else {
          setLoading(false);
          errorToast(response?.data?.message ?? 'Something went wrong');
        }
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    }
  };
  const handleMarksComplete = async () => {
    setLoading(true);
    try {
      const payload = {
        plan_id: id,
        custom_id: String(myActivityData?.maa?.activity_id),
        activity_id: String(myActivityData?.activity_id),
        type: ActName?.type,
        user_id: user?.id,
        org_id: user?.org_id,
      };

      const response: any = await addUpdateQuery(
        '/my-plan/complete-activity/create',
        payload
      );
      if (response?.data?.success == 1) {
        setLoading(false);
        dispatch(setActivitiesVisible(true));

        if (response?.data?.flag == 1) {
          setSecondPopup(true);
        } else {
          setSucssesModelOpen(true);
        }
      } else {
        setLoading(false);
        errorToast(response?.data?.message ?? 'Something went wrong');
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const modelOpen = ({ link, acname }: any) => {
    setLink(link);
    setAcname(acname);
    setModelOpen(true);
  };
  const onClose = () => {
    setModelOpen(false);
    getplans();
  };

  useEffect(() => {
    const handleClick = (event: any) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')) {
        setTimeout(() => handleMarksComplete(), 1000); // Delay call after navigation
      } else {
        event.preventDefault();
        handleMarksComplete();
      }
    };

    const content: any = contentRef.current;

    if (content) {
      const links = content.querySelectorAll('a.innerclicktocomplete');
      const buttons = content.querySelectorAll('button');

      _forEach(links, (link: any) =>
        link.addEventListener('click', handleClick)
      );
      _forEach(buttons, (button: any) =>
        button.addEventListener('click', handleClick)
      );

      // Cleanup event listeners on component unmount
      return () => {
        _forEach(links, (link: any) =>
          link.removeEventListener('click', handleClick)
        );
        _forEach(buttons, (button: any) =>
          button.removeEventListener('click', handleClick)
        );
      };
    }
  }, [myActivityData]);

  const renderActivityDetails = (category_status: number) => {
    switch (category_status) {
      case 1: // 1
        return <EventDetail ActName={myActivityData} getplans={getplans} />;
      case 2: // 2
        return <QuizDetails ActName={myActivityData} getplans={getplans} />;
      case 3: // 3
        return (
          <ActivityTrackerDetails
            ActName={myActivityData}
            getplans={getplans}
          />
        );
      case 4: // 4
        return (
          <QuicklinkDetails ActName={myActivityData} getplans={getplans} />
        );
      case 5: // 5
        return (
          <ChallengeDetails ActName={myActivityData} getplans={getplans} />
        );
      case 6: // 6
        return (
          <EmotionalwellbeingDetails
            ActName={myActivityData}
            getplans={getplans}
          />
        );
      case 7: // 7
        return (
          <FitnessvideoDetails ActName={myActivityData} getplans={getplans} />
        );
      case 8: // 8
        return (
          <AssessmentsDetails ActName={myActivityData} getplans={getplans} />
        );
      case 9: // 9
        return (
          <ForminstructionsDetails
            ActName={myActivityData}
            getplans={getplans}
          />
        );
      case 10: // 10
        return <StepsDetails ActName={myActivityData} getplans={getplans} />;
      case 11: // 11
        return <WaterDetails ActName={myActivityData} getplans={getplans} />;
      case 12: // 12
        return <FoodsDetails ActName={myActivityData} getplans={getplans} />;
      case 13: // 13
        return (
          <UploadActivityDetails
            ActName={myActivityData}
            getplans={getplans}
            id={id}
          />
        );
      case 15: // 15(Other Activity)
        return (
          <OtherActivityDetails ActName={myActivityData} getplans={getplans} />
        );
      default:
        return null;
    }
  };

  return (
    <div>
      {isMobile && (
        <Stack spacing={2} direction='row' alignItems='center' mb={2.5}>
          <span
            className='cursor-pointer'
            onClick={() => {
              handleBackButtonClick();
            }}
          >
            <BackIconSVG
              fillColor='var(--icon-color)'
              fillShirt='var(--icon-opacity)'
            />
          </span>

          <Typography
            fontSize={'1.375rem'}
            fontWeight={500}
            color={'var(--body-text-color)'}
          >
            {t('My Plans')}
          </Typography>
        </Stack>
      )}
      <Grid p={isMobile ? 0 : 3} pl={isMobile ? 0 : 1}>
        <Box id={`activitysection${myActivityData?.id}`}>
          <StatusIconWrapper
            direction='row'
            alignItems='center'
            gap={0.5}
            mb={2}
          >
            {myActivityData?.completeper >= 100 ? (
              <CheckCircleIcon className='icon-complete' />
            ) : (
              <CheckCircleOutlineRoundedIcon className='icon-incomplete' />
            )}

            <Typography
              fontSize={'1.125rem'}
              fontWeight={400}
              color={
                myActivityData?.completeper >= 100
                  ? 'var(--primary-button-background-color)'
                  : 'var(--body-text-color)'
              }
            >
              {t(ActName)} :
            </Typography>
          </StatusIconWrapper>
          {myActivityData?.description !== '' && (
            <Text>
              <BoxStyle ref={contentRef}>
                <RenderHTMLText text={myActivityData?.description} />
              </BoxStyle>
            </Text>
          )}

          {myActivityData?.activity_description &&
            myActivityData?.activity_description != '' && (
              <Typography
                fontSize='1rem'
                mt={1.8}
                mb={1.8}
                fontWeight={600}
                color='var(--body-text-color)'
                component={'div'}
              >
                <RenderHTMLText text={myActivityData?.activity_description} />
              </Typography>
            )}

          {myActivityData?.button_status === 1 &&
          ((myActivityData?.link_type === 1 &&
            myActivityData?.internal_link !== '') ||
            (myActivityData?.link_type === 0 &&
              myActivityData?.link !== '')) ? (
            <Stack
              direction='row'
              gap={
                !myActivityData?.isComplete &&
                myActivityData?.type !== 3 &&
                (myActivityData?.link_type !== 0 || myActivityData?.link === '')
                  ? '1.5rem'
                  : 0
              }
            >
              <Box>{renderActivityDetails(category_status)}</Box>
              <MyActivityLinkButton
                Myactivitydata={myActivityData}
                modelOpen={modelOpen}
                handleMarkComplete={handleMarksComplete}
              />
            </Stack>
          ) : (
            <Box>{renderActivityDetails(category_status)}</Box>
          )}

          {myActivityData?.oa != null &&
            _map(myActivityData?.oa, (oa: any, index: number) => {
              return (
                <Box
                  key={index}
                  marginTop={2}
                  id={`optionalactivitysection${oa?.id}`}
                >
                  <Typography
                    fontSize='1rem'
                    mb={1.8}
                    fontWeight={600}
                    color='var(--body-text-color)'
                  >
                    {t(oa?.activity_name)} :
                  </Typography>
                  {oa?.description !== '' && (
                    <Text>
                      <BoxStyle>
                        <RenderHTMLText
                          text={oa?.description}
                          ref={contentRef}
                        />
                      </BoxStyle>
                    </Text>
                  )}
                  {oa?.button_status === 1 &&
                  ((oa?.link_type === 1 && oa?.internal_link !== '') ||
                    (oa?.link_type === 0 && oa?.link !== '')) ? (
                    <Stack
                      direction='row'
                      gap={
                        !oa?.isComplete &&
                        oa?.type !== 3 &&
                        (oa?.link_type !== 0 || oa?.link === '')
                          ? '1.5rem'
                          : 0
                      }
                    >
                      <Box>{renderActivityDetails(oa?.category_status)}</Box>
                      <MyActivityLinkButton
                        Myactivitydata={oa}
                        modelOpen={modelOpen}
                        handleMarkComplete={handleMarksComplete}
                      />
                    </Stack>
                  ) : (
                    <Box>{renderActivityDetails(oa?.category_status)}</Box>
                  )}
                </Box>
              );
            })}
        </Box>
      </Grid>

      <VideoModel
        modelopen={modelopen}
        onClose={onClose}
        link={link}
        acname={acname}
        myActivityData={myActivityData}
        markComplete={markComplete}
        handleMarkComplete={handleMarkComplete}
      />
      <SuccessModel
        sucssesModelOpen={sucssesModelOpen}
        setSucssesModelOpen={setSucssesModelOpen}
        getplans={getplans}
      />
      <DiologPopup
        open={secondPopup}
        displayTitle={false}
        handleClose={() => {
          setSecondPopup(false);
        }}
        title={'Approved'}
        content={'Activity Already Completed'}
      />
    </div>
  );
};

export default AllActivities;
