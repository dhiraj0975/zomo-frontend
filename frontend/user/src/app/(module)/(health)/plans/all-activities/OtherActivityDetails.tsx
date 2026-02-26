import { useApiQueries } from '@/api';
import Button from '@/components/Button';
import DiologPopup from '@/components/Dialog';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';
import { BUTTON_TYPE, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import { useParams } from 'next/navigation';
import { Fragment, useState } from 'react';
import { SuccessModel } from './common';

const OtherActivityDetails = ({ ActName, getplans }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const params = useParams<any>();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [sucssesModelOpen, setSucssesModelOpen] = useState(false);
  const [secondPopup, setSecondPopup] = useState(false);
  const add_image: Number = ActName?.add_image;
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const id = !params?.id ? NULL : parseInt(params?.id as string);
  const tableDataStyle =
    ActName?.link_type === 0 && ActName?.link !== ''
      ? { display: 'none' }
      : { display: 'block' };
  const isMarkCompleteDisabled =
    ActName?.start_mark_complete === 1 || ActName?.end_mark_complete === 1;
  const isComplete = ActName?.completeper >= 100;
  const buttonText = ActName?.button_text || 'Mark as Complete';
  const { user } = useAuth();

  const handleMarkComplete = async () => {
    setLoading(true);
    try {
      const payload = {
        plan_id: id,
        custom_id: String(ActName?.maa?.activity_id),
        activity_id: String(ActName?.activity_id),
        type: ActName?.type,
        user_id: user?.id,
        org_id: user?.org_id,
      };

      const createWaterLog: any = await addUpdateQuery(
        '/my-plan/complete-activity/create',
        payload
      );
      if (createWaterLog?.data?.success == 1) {
        setLoading(false);
        if (createWaterLog?.data?.flag == 1) {
          setSecondPopup(true);
        } else {
          setSucssesModelOpen(true);
        }
      } else {
        setLoading(false);
        errorToast(createWaterLog?.data?.message ?? 'Something went wrong');
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };
  return (
    <Fragment>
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

      {!isComplete &&
        ActName?.type !== 3 &&
        (isMarkCompleteDisabled
          ? (ActName?.link_type !== 0 || ActName?.link === '') && (
              <Box sx={tableDataStyle}>
                <Button
                  textTransform='none'
                  type={BUTTON_TYPE.SUBMIT}
                  text={buttonText}
                  width='fit-content'
                  minwidth={'66px'}
                  height={41}
                  fontSize={16}
                  disabled
                />
              </Box>
            )
          : (ActName?.link_type !== 0 || ActName?.link === '') && (
              <Box sx={tableDataStyle}>
                <Button
                  textTransform='none'
                  type={BUTTON_TYPE.SUBMIT}
                  text={buttonText}
                  width='fit-content'
                  height={41}
                  fontSize={16}
                  onClick={handleMarkComplete}
                  loading={loading}
                  disabled={ActName?.end_mark_complete === 1 ? true : false}
                />
              </Box>
            ))}
    </Fragment>
  );
};
export default OtherActivityDetails;
