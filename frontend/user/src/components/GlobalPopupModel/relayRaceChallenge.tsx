'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import _map from 'lodash/map';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import { RelayRaceSvg } from '../Dialog/StatusSvg';
import CustomTooltip from '../Tooltip';
import Stack from '@mui/material/Stack';

const StyledBox = styled(Box)`
  position: absolute;
  top: 15%;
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

const RelayRaceChallenge = ({
  close,
  shadow,
  bgColor,
  userData,
  userOrgId,
  popupDetails,
}: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const handleReplayRaceClose = async () => {
    try {
      const response = await addUpdateQuery(
        '/challenge/schedule-challenge/relay-race-baton-status',
        {
          schedule_id: popupDetails?.Schedule_id,
          action: popupDetails?.action,
          join_id: popupDetails?.join_id,
          org_id: userOrgId,
          popup_name: 'challengeRelayRace',
          user_id: userData?.id,
        }
      );
      if (response?.data?.success === 1) {
      }
    } catch (error) {
      return serverErrorToast(error);
    }
    const popupData = JSON.parse(localStorage.getItem('popupData') || '{}');
    popupData.challengeRelayRace = 0;
    localStorage.setItem('popupData', JSON.stringify(popupData));
  };

  const handleUpdateBatonStatus = async () => {
    setLoading(true);
    try {
      const response = await addUpdateQuery('/user/update-popup', {
        popup_name: 'challengeRelayRace',
        userFormId: popupDetails?.userFormId,
        pop_status: popupDetails?.pop_status,
        org_id: userOrgId,
        user_id: userData?.id,
      });
      if (response?.data?.success === 1) {
      }
    } catch (error) {
      return serverErrorToast(error);
    }
    setLoading(false);
  };

  const handleButtonClick = () => {
    close();

    if (popupDetails?.popup_order === 2) {
      handleReplayRaceClose();
    } else {
      handleUpdateBatonStatus();
    }

    router.push(`/my-challenges/${popupDetails?.Schedule_id}?Relay_race`);
  };

  return (
    <Box minHeight={450} position='relative'>
      <StyledBox>
        <RelayRaceSvg />
      </StyledBox>
      <StyledBox2>
        <Box maxWidth={{ xs: '100%', sm: '100%', md: '100%' }}>
          <CustomTooltip
            title={popupDetails?.customname || ''}
            bgColor='var(--body-background-color)'
            placement='top'
          >
            <Typography
              variant='h2'
              fontWeight={500}
              color='var(--text-color)'
              textAlign='center'
              mb={2}
              mt={10}
              sx={{
                wordBreak: 'break-word',
                cursor: 'pointer',
              }}
              noWrap
            >
              {popupDetails?.customname}
            </Typography>
          </CustomTooltip>
        </Box>
        <Typography
          color='var(--placeholder-text-color)'
          textAlign='center'
          mb={3}
        >
          {popupDetails?.item_desc}
        </Typography>
        <Stack
          direction='row'
          justifyContent='center'
          alignItems='center'
          gap={2}
        >
          <Button
            onClick={() => {
              handleButtonClick();
            }}
            text='Back to Challenge'
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
            width={158}
          />

          <Button
            className='outline-primary'
            onClick={() => {
              close();
              handleReplayRaceClose();
            }}
            text='Close'
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
            loading={loading}
            width={80}
          />
        </Stack>
      </StyledBox2>
    </Box>
  );
};

export default RelayRaceChallenge;
