import React, { useState } from 'react';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import { CoinIconPopups } from '@/images/icons/input';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import Image from 'next/image';

// Utils
import ActionButton from '@/components/Table/actionButton';

// Icon
import CloseIcon from '@mui/icons-material/Close';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/contexts/LangContext';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  position: absolute;
  top: 18%;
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
  min-height: 270px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0px 0px 10px 0px #0000001a;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

const TokenReceivedChallenge = ({
  close,
  bgColor,
  shadow,
  popupDetails,
  loadPopupStaus,
}: any) => {
  const { t } = useTranslation();
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const ClosePopUp = async () => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/update-popup', {
        popup_name: 'TokenReceivedPopup',
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        setLoading(false);
        //Show next popup only for TokenReceivedPopup
        if (
          popupDetails?.nextPopup === 1 &&
          typeof loadPopupStaus === 'function'
        ) {
          loadPopupStaus(true);
        }
        close();
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box
      minHeight={450}
      bgcolor='inherit'
      position='relative'
      sx={{
        '.actions-icon': {
          position: 'absolute',
          right: '20px',
          top: '105px',
          zIndex: 2,
        },
      }}
    >
      <ActionButton
        icon={<CloseIcon />}
        title='Close'
        onClick={() => ClosePopUp()}
        mr='0'
      />
      <StyledBox>
        <Image
          src='/images/icons/Token.gif'
          alt='Coin Icon'
          width={250}
          unoptimized
          height={250}
        />
      </StyledBox>
      <StyledBox2>
        <Typography
          fontSize='1.3rem'
          fontWeight={500}
          textAlign='center'
          mt={8}
        >
          {t('Congrats! You have earned')}
        </Typography>
        <Typography fontSize='3.5rem' fontWeight={500} textAlign='center'>
          {getSingularPluralLabel(
            popupDetails?.details?.TokenReceived ?? 0,
            `${t('Tokens')}!`,
            `${t('Token')}!`,
            true
          )}
        </Typography>

        <Box mt={2}>
          <Button
            className='outline-primary'
            onClick={() => {
              ClosePopUp();
              if (
                popupDetails?.challenge_id &&
                popupDetails?.userJoinStatus === 1
              ) {
                router.push(
                  `/my-challenges/${popupDetails?.challenge_id}?Random_Acts_of_Kindness`
                );
              } else if (
                popupDetails?.challenge_id &&
                popupDetails?.userJoinStatus !== 1
              ) {
                router.push(
                  `/join-challenges?challengeId=${popupDetails?.challenge_id}`
                );
              } else {
                router.push('/join-challenges');
              }
            }}
            text='Click here to view details'
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
            width={118}
          />
        </Box>
      </StyledBox2>
    </Box>
  );
};

export default TokenReceivedChallenge;
