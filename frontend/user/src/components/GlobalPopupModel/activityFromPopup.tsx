'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import { ApprovedSvg, DeclinedSvg } from '../Dialog/StatusSvg';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

const StyledBox = styled(Box)`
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

const ActivityFromPopup = ({ close, userData, popupDetails }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const router = useRouter();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const formStatus = popupDetails?.activity_popup;
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const ClosePopUp = async () => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/update-popup', {
        popup_name: 'activity_popup',
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        setLoading(false);
        close();
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };
  return (
    <div>
      <Box minHeight={450} position='relative'>
        <StyledBox>
          {formStatus === 1 ? (
            <ApprovedSvg fillColor='var(--theme-color)' />
          ) : (
            <DeclinedSvg fillColor='var(--theme-color)' />
          )}
        </StyledBox>
        <StyledBox2>
          <Typography
            variant='h2'
            fontWeight={500}
            color='var(--text-color)'
            textAlign='center'
            mt={'50px'}
            mb={'20px'}
          >
            {popupDetails?.title}
          </Typography>

          <Box>
            <Button
              onClick={() => {
                ClosePopUp();
                router.push('/activity-forms?tab=1');
              }}
              text='Back to dashboard'
              loading={loading}
              width={66}
              backgroundColor={
                formStatus === 1 ? `` : `var(--disable-button-color)`
              }
              borderColor={
                formStatus === 1 ? `` : `var(--disable-button-color)`
              }
            />
          </Box>
        </StyledBox2>
      </Box>
    </div>
  );
};

export default ActivityFromPopup;
