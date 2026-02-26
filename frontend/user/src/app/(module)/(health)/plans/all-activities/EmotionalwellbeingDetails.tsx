import { Fragment, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import ReactPlayer from 'react-player';
import { useTranslation } from '@/contexts/LangContext';
import Link from 'next/link';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { VideoModel } from './common';
import styled from '@emotion/styled';
const CenteredIframeBox = styled(Box)`
  text-align: -webkit-center;
`;
const EmotionalwellbeingDetails = ({ ActName, getplans }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [value, setValue] = useState<number | null>(2);
  const [open, setOpen] = useState(false);
  const [acname, setAcname] = useState('');
  const [link, setLink] = useState('');
  const [loading, setLoading] = useState(false);
  const [markComplete, setMarkComplete] = useState(false);

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const handleMarkComplete = async () => {
    if (markComplete === false) {
      setLoading(true);
      try {
        const payload = {
          post_id: ActName?.ew_post?.id,
          user_id: user?.id,
          org_id: user?.org_id,
          activity_id: ActName?.activity_id,
        };

        const response: any = await addUpdateQuery(
          '/emotional-wellbeing/post-click/create',
          payload
        );
        if (response?.data?.success == 1) {
          setLoading(false);
          successToast(response?.data?.message);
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
  const modelOpen = ({ link, acname }: { link: string; acname: string }) => {
    setLink(link);
    setAcname(acname);
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
    getplans();
  };

  return (
    <div>
      <VideoModel
        modelopen={open}
        onClose={onClose}
        link={link}
        acname={acname}
        myActivityData={ActName}
        markComplete={markComplete}
        handleMarkComplete={handleMarkComplete}
      />

      {ActName?.ew_post ? (
        <Fragment>
          {ActName?.display_type === 0 ? (
            <Button
              type={BUTTON_TYPE.SUBMIT}
              text='Watch the webinar recording'
              width='fit-content'
              height={41}
              fontSize={16}
              textTransform='none'
              onClick={() => {
                modelOpen({
                  link: ActName?.ew_post?.display_area,
                  acname: ActName?.activity_name,
                });
              }}
            />
          ) : (
            <CenteredIframeBox className='i-frame'>
              <ReactPlayer
                src={ActName?.ew_post?.display_area}
                controls={true}
                loop={true}
                width='100%'
                height={360}
                onProgress={(progress: any) => {
                  const videoElement = progress?.target;
                  const currentTime =
                    videoElement?.currentTime ||
                    videoElement?.getCurrentTime?.();
                  if (
                    currentTime >= ActName?.video_second &&
                    ActName?.completeper < 100 &&
                    !markComplete
                  ) {
                    handleMarkComplete();
                  }
                }}
              />
            </CenteredIframeBox>
          )}
        </Fragment>
      ) : ActName?.module_id === 9 && ActName?.org_activity_id == '0' ? (
        <Link href='/emotional-well-being/dashboard' target='_blank'>
          <Button
            textTransform='none'
            text={ActName?.button_text || 'Click here'}
            width='fit-content'
            minwidth='fit-content'
            height={41}
            fontSize={16}
          />
        </Link>
      ) : null}
    </div>
  );
};
export default EmotionalwellbeingDetails;
