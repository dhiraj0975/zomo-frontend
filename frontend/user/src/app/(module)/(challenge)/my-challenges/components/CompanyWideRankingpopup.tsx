'use client';

import { useApiQueries } from '@/api';
import ButtonStyled from '@/components/Button';
import useAuth from '@/contexts/useAuth';
import Typography from '@mui/material/Typography';
import { BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import { useRouter } from 'next/navigation';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { useTranslation } from '@/contexts/LangContext';

const CompanyWideRankingpopup = ({
  data,
  close,
  refreshList,
  mainData,
  joinUserId,
}: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const router = useRouter();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const { user } = useAuth();
  const isLeaderBoardAskData = localStorage.getItem('is_leaderboard_Data');
  const parsedisLeaderBoardAskData = isLeaderBoardAskData
    ? JSON.parse(isLeaderBoardAskData)
    : {};

  const handlePopup = async (isRanking: number = 1) => {
    try {
      const response = await addUpdateQuery(
        '/challenge/schedule-challenge-join-users/update',
        {
          id: joinUserId,
          in_ranking: isRanking,
          schedule_id: mainData?.sc?.id || mainData?.id,
          user_id: user?.id,
          org_id: user?.org_id,
        },
        'put'
      );
      if (response?.data?.success === 1) {
        successToast('Successfully updated');
        refreshList();
        const existingData = parsedisLeaderBoardAskData || {};
        const challengeId = mainData?.sc?.id || mainData?.id;

        if (challengeId) {
          localStorage.setItem(
            'is_leaderboard_Data',
            JSON.stringify({
              ...existingData,
              [challengeId]: isRanking === 1 ? 2 : 0,
            })
          );
          router.push(
            `/my-challenges/${challengeId}/?${mainData?.ch?.bio_challenge_type}`
          );
        }
        close();
      } else {
        errorToast('Something went wrong');
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  return (
    <Box
      sx={{
        textAlign: 'center',
      }}
    >
      <FallBackImg
        src={data?.challengeDetails?.custom_logo}
        alt='Company Wide Ranking'
        width={150}
        height={150}
      />

      <Typography
        fontWeight={500}
        color='var(--placeholder-text-color)'
        mb={3}
        mt={3}
        textAlign='center'
      >
        {mainData?.ch?.bio_challenge_type == 'Mile_layout' ||
        mainData?.challenge?.bio_challenge_type == 'Mile_layout'
          ? t(`Popup_Msg_Activity_Mile_Challenge`)
          : mainData?.ch?.bio_challenge_type == 'Move_more' ||
            mainData?.challenge?.bio_challenge_type == 'Move_more'
          ? t(`Do you want to be included in company wide rankings`)
          : t(`Popup_Msg_Activity_Steps_Challenge`)}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: '24px',
          justifyContent: 'center',
        }}
      >
        <ButtonStyled
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text='Yes'
          width={196}
          onClick={() => {
            handlePopup(0);
          }}
        />
        <ButtonStyled
          className='outline-primary'
          text='No'
          onClick={() => {
            handlePopup(1);
          }}
          width={196}
        />
      </Box>
    </Box>
  );
};

export default CompanyWideRankingpopup;
