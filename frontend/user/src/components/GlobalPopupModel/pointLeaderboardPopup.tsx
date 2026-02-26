'use client';

import { useState } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Typography from '@mui/material/Typography';
import { BUTTON_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import RenderHTMLText from '../HTMLText';
import useAuth from '@/contexts/useAuth';

// Utils
import ActionButton from '@/components/Table/actionButton';

// Icon
import CloseIcon from '@mui/icons-material/Close';
import useLangTranslation from '@/contexts/useLangTranslation';

const PointLeaderboardPopup = ({ close, userOrgId, popupDetails }: any) => {
  useLangTranslation({
    menu: ['Dashboard'],
    sub_menu: {},
    common: ['PointLeaderboardPopup'],
  });
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();

  const ClosePopUp = async (status: number) => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/update-popup', {
        popup_name: 'loginpointsleaderboardpopup',
        pointsleaderboardstatus: status,
        user_id: user?.id,
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        setLoading(false);
        localStorage.setItem('pointsLeaderboardPopupStatus', status.toString());
        close();
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const closeButtonStyle = {
    position: 'absolute',
    right: '0px',
    top: '-35px',
    zIndex: 2,
  };

  return (
    <Box
      position='relative'
      sx={{
        '.actions-icon': closeButtonStyle,
      }}
    >
      <ActionButton
        icon={<CloseIcon />}
        title='Close'
        onClick={() => ClosePopUp(2)}
        mr='0'
      />
      {popupDetails?.desc && (
        <Typography
          fontWeight={500}
          color='var(--placeholder-text-color)'
          mt={'38px'}
          component={'div'}
        >
          <RenderHTMLText text={popupDetails?.desc} />
        </Typography>
      )}
      <FormControl
        sx={{
          mt: 2,
          flexDirection: 'row',
          gap: 1.3,
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <Button
          type={BUTTON_TYPE.SUBMIT}
          // loading={loading}
          text='Yes'
          width={119}
          mr={10}
          onClick={() => ClosePopUp(1)}
        />
        <Button
          className='outline-primary'
          onClick={() => ClosePopUp(2)}
          text='No'
          HoverbgColor='var(--primary-button-background-color)'
          HoverColor='white'
        />
      </FormControl>
    </Box>
  );
};

export default PointLeaderboardPopup;
