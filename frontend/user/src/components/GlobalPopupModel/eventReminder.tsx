import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import Button from '@/components/Button';
import RenderHTMLText from '../HTMLText';
import styled from '@emotion/styled';
import { useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { useTranslation } from '@/contexts/LangContext';

const StyledLink = styled(Link)({
  textDecoration: 'none',
  color: 'var(--placeholder-text-color)',
  fontSize: '16px',
  fontWeight: 500,
});

const EventReminder = ({ close, userData, popupDetails }: any) => {
  const { addUpdateQuery } = useApiQueries();
  const [loading, setLoading] = React.useState(false);
  const { t } = useTranslation();

  const serverErrorToast = useServerToast();
  const ClosePopUp = async () => {
    setLoading(true);
    try {
      const response: any = await addUpdateQuery('/user/update-popup', {
        popup_name: 'event_remider_popup',
        returndataid: popupDetails?.returndataid,
        returndatalimit: popupDetails?.returndatalimit,
        user_id: userData?.id,
        org_id: userData?.org_id,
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
      <Box textAlign='center'>
        <Typography variant='h2' fontWeight={500} mb={'8px'} textAlign='center'>
          {t('Event Reminder')}
        </Typography>
        {popupDetails?.eventReminderstring && (
          <Typography
            fontWeight={500}
            mt={'2px'}
            textAlign='center'
            color='var(--placeholder-text-color)'
          >
            <RenderHTMLText text={popupDetails?.eventReminderstring} />
          </Typography>
        )}
        {popupDetails?.Support && (
          <Typography
            fontWeight={500}
            mt={'2px'}
            textAlign='center'
            color='var(--placeholder-text-color)'
          >
            <RenderHTMLText text={popupDetails?.Support} />
          </Typography>
        )}
        <Box mt={3}>
          <Button
            className='outline-primary'
            onClick={() => ClosePopUp()}
            text='Close'
            loading={loading}
            HoverbgColor='var(--primary-button-background-color)'
            HoverColor='white'
          />
        </Box>
      </Box>
    </div>
  );
};

export default EventReminder;
