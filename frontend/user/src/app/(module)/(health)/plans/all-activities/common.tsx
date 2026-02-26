// React
import React, { Fragment, useEffect, useState } from 'react';

// Next.js
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// MUI Components
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// Third-party Libraries
import _isEmpty from 'lodash/isEmpty';
import ReactPlayer from 'react-player';

// Contexts
import { useTranslation } from '@/contexts/LangContext';

// Components
import Button from '@/components/Button';
import ModalStyled from '@/components/Modal';

// Constants and Assets
import { BUTTON_TYPE } from '@common/constants/defaults';
import { CongratulationSvg } from '@/images/common/comminSvgFile';

// Generic Link Component
const LinkButton = ({ ActName, defaultLink, buttonText }: any) => {
  const [link, setLink] = useState('');

  useEffect(() => {
    let link: string = defaultLink; // Set link to default value
    if (ActName?.link_type === 0 && ActName?.link !== '') {
      link =
        ActName?.link?.startsWith('http://') ||
        ActName?.link?.startsWith('https://')
          ? ActName?.link
          : `https://${ActName?.link}`;
    } else if (ActName?.link_type === 1 && ActName?.internal_link !== '') {
      link = ActName?.internal_link ?? defaultLink;
    }
    setLink(link);
  }, [ActName, defaultLink]);

  return (
    <Fragment>
      <Link href={link} target='_blank'>
        <Button
          textTransform='none'
          text={buttonText}
          width='fit-content'
          height={41}
          fontSize={16}
        />
      </Link>
    </Fragment>
  );
};

const CommonButton = ({ ActName }: any) => {
  return (
    <Button
      textTransform='none'
      text={ActName?.button_text || 'Click Here'}
      width='fit-content'
      height={41}
      fontSize={16}
    />
  );
};

// Specific Components using the Generic Link Component

export const EventDetail = ({ ActName, getplans }: any) => {
  const router = useRouter();

  const handleEventClick = () => {
    if (ActName?.hide_button === 0) {
      if (
        (ActName?.link_type === 0 && ActName?.link !== '') ||
        (ActName?.link_type === 1 && ActName?.internal_link !== '')
      ) {
        return (
          <LinkButton
            ActName={ActName}
            defaultLink='/events'
            buttonText={ActName?.button_text || 'Click Here'}
          />
        );
      } else if (!_isEmpty(ActName?.Events)) {
        if (ActName?.Events?.id) {
          if (ActName?.Events?.event_type === 2) {
            return (
              <Link href={ActName?.Events?.external_link} target='_blank'>
                {CommonButton({ ActName: ActName })}
              </Link>
            );
          } else if (ActName?.Events?.category_id == null) {
            return (
              <Link
                href={`/events?eventId=${ActName?.Events?.id}`}
                target='_blank'
              >
                {CommonButton({ ActName: ActName })}
              </Link>
            );
          } else {
            return (
              <Link
                href={`/events/category?category_id=${ActName?.Events?.category_id}&eventId=${ActName?.Events?.id}`}
                target='_blank'
              >
                {CommonButton({ ActName: ActName })}
              </Link>
            );
          }
        }
      } else if (!_isEmpty(ActName?.Events_category)) {
        return (
          <Link
            href={`/events?eventId=${ActName?.Events_category?.id}`}
            target='_blank'
          >
            {CommonButton({ ActName: ActName })}
          </Link>
        );
      } else {
        return (
          <Link href={'/events'} target='_blank'>
            {CommonButton({ ActName: ActName })}
          </Link>
        );
      }
    }
  };

  return <Fragment>{handleEventClick()}</Fragment>;
};

export const QuizDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/quizzes'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const QuicklinkDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/quick-link'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const ChallengeDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/join-challenges'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const FitnessvideoDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink={
            ActName?.fpost_id
              ? `/fitness-videos/${ActName?.fpost_id}`
              : `/fitness-videos`
          }
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const AssessmentsDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/my-health/assessment'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const ForminstructionsDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/activities'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const ActivityTrackerDetails = ({ ActName, getplans }: any) => {
  return (
    <Fragment>
      {ActName?.hide_button === 0 && (
        <LinkButton
          ActName={ActName}
          defaultLink='/activity-forms'
          buttonText={ActName?.button_text || 'Click Here'}
        />
      )}
    </Fragment>
  );
};

export const MyActivityLinkButton = ({
  Myactivitydata,
  modelOpen,
  handleMarkComplete,
}: any) => {
  // Check if link is from YouTube or Vimeo
  const isYouTubeOrVimeo =
    Myactivitydata?.link &&
    (Myactivitydata?.link?.toLowerCase()?.includes('youtube.com') ||
      Myactivitydata?.link?.toLowerCase()?.includes('player.vimeo.com'));

  // Conditionally render button if button_status is enabled
  if (Myactivitydata?.button_status === 1) {
    if (Myactivitydata?.link_type === 0 && Myactivitydata?.link !== '') {
      // External link handling

      return (
        <div>
          {isYouTubeOrVimeo ? (
            <Button
              textTransform='none'
              text={Myactivitydata?.activity_button_text}
              width='fit-content'
              height={41}
              fontSize={16}
              // ml={'1.5rem'}
              // mt={24}
              onClick={() => {
                modelOpen({
                  link: Myactivitydata?.link,
                  acname: Myactivitydata?.activity_name,
                });
              }}
            />
          ) : (
            <Link href={Myactivitydata?.link} target='_blank'>
              <Button
                textTransform='none'
                text={Myactivitydata?.activity_button_text}
                width='fit-content'
                height={41}
                fontSize={16}
                // ml={'1.5rem'}
                // mt={24}
                onClick={() => {
                  handleMarkComplete();
                }}
              />
            </Link>
          )}
        </div>
      );
    } else if (
      Myactivitydata?.link_type === 1 &&
      Myactivitydata?.internal_link !== ''
    ) {
      if (Myactivitydata?.internal_link) {
        return (
          <Link href={Myactivitydata?.internal_link} target='_blank' passHref>
            <Button
              textTransform='none'
              text={Myactivitydata?.activity_button_text}
              width='fit-content'
              height={41}
              fontSize={16}
              // ml={'1.5rem'}
              // mt={24}
              // onClick={() => {
              //   handleMarkComplete();
              // }}
            />
          </Link>
        );
      }
    }
  }

  return null; // Return null if conditions are not met
};

export const SuccessModel = ({
  sucssesModelOpen,
  setSucssesModelOpen,
  getplans,
}: any) => {
  const { t } = useTranslation();
  return (
    <ModalStyled open={sucssesModelOpen} width={600} closeButton={false}>
      <Stack alignItems='center' justifyContent='center' gap={3} mt={4} mb={5}>
        <Box height='17.125rem' width='17.125rem'>
          <CongratulationSvg themeColor='var(--theme-color)' />
        </Box>
        <Typography
          fontSize={'1.375rem'}
          fontWeight={500}
          textAlign='center'
          textTransform={'uppercase'}
        >
          {t(`Congratulations`)}!
        </Typography>
        <Typography
          fontSize={'1rem'}
          fontWeight={400}
          textAlign='center'
          color='var(--icon-default-color)'
        >
          {t(`You have successfully completed the activity`)}
        </Typography>

        <Box mt={2}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            onClick={() => {
              setSucssesModelOpen(false);
              getplans();
            }}
            height={41}
            fontSize={16}
            width='fit-content'
            text='Back to Plan'
            HoverbgColor='var(--theme-color)'
            HoverColor='white'
          />
        </Box>
      </Stack>
    </ModalStyled>
  );
};

export const VideoModel = ({
  modelopen,
  onClose,
  link,
  acname,
  myActivityData,
  markComplete,
  handleMarkComplete,
}: any) => {
  return (
    <ModalStyled
      open={modelopen}
      onClose={onClose}
      width={600}
      title={acname}
      closeButton
    >
      <ReactPlayer
        src={link}
        controls={true}
        loop={true}
        width='100%'
        height={360}
        onProgress={(progress: any) => {
          const videoElement = progress?.target;
          const currentTime =
            videoElement?.currentTime || videoElement?.getCurrentTime?.();
          if (
            currentTime >= myActivityData?.video_second &&
            myActivityData?.completeper < 100 &&
            !markComplete
          ) {
            handleMarkComplete();
          }
        }}
      />
    </ModalStyled>
  );
};
