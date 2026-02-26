'use client';

// Libraries
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';

// Material-UI Components
import Box from '@mui/material/Box';
import Close from '@mui/icons-material/Close';
import Grid from '@mui/material/Grid';
import LocationOnIcon from '@mui/icons-material/LocationOn';

// Common Components
import Button from '@/components/Button';
import CardStyled from '@/components/Card';
import EventFilter from './event-filter';
import EventsPopups from '../event-popup';
import IconButtonStyled from '@/components/IconButton';
import ModalStyled from '@/components/Modal';

// Images
import { CalendarSvg } from '@/images/module';

// Utils
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import { eventData } from '@common/mocks/events';

// Contexts
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';

// Next.js
import { useSearchParams } from 'next/navigation';
import UserContainer from '@/components/Container/userContainer';
import Typography from '@mui/material/Typography';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const ViewMoreEvent = () => {
  useLangTranslation({
    menu: ['Events'],
    sub_menu: {
      Events: ['Events', 'Category'],
    },
  });
  const tabsParams = useSearchParams();

  const searchTab = tabsParams.get('id');
  const { t } = useTranslation();
  const [open, setOpen] = useState<any>(false);
  const [width] = useState(600);
  const [subMenu, setSubMenu] = useState<any>([]);
  const [disabledButtons, setDisabledButtons] = useState<{
    [key: number]: boolean;
  }>({});

  useEffect(() => {
    const disabledButtons = eventData.reduce(
      (acc, event) =>
        event.CategoryId === 1 ? { ...acc, [event.id]: true } : acc,
      {}
    );
    setDisabledButtons(disabledButtons);
    setSubMenu(eventData.find((subEvents: any) => subEvents.id == searchTab));
  }, [eventData]);

  const DataLength = subMenu.subEvents?.length || 0;

  const EventButton = (eventId: number) => {
    const eventExternal = eventData.find(
      (event) => event.id == eventId && event.CategoryId == 3
    );
    eventExternal ? window.open(eventExternal?.link, '_blank') : setOpen(true);
  };

  const onClose = () => setOpen(false);

  return (
    <UserContainer pageTitle={'Events'} plugin={'Events'}>
      <ModalStyled open={open} onClose={onClose} width={width} title='Title'>
        <EventsPopups close={onClose} />
      </ModalStyled>
      <CardStyled
        ModelTitle='Event'
        IncardTitle={`${getSingularPluralLabel(
          DataLength,
          t('Events'),
          t('Event'),
          true
        )}}`}
        filterHere={<EventFilter />}
      >
        <Grid container spacing={2} marginTop={1}>
          {_map(subMenu.subEvents, (event, index) => (
            <Grid size={{ xs: 4 }} key={index}>
              <CardStyled
                boxShadow='0px 0px 4px 1px #0000000F'
                backgroundColor='var(--module-card-back-color)'
                mb='0'
              >
                <Grid container spacing={2}>
                  <Grid size={{ xs: 7 }}>
                    <Typography variant='body2' fontWeight={500} mb={1}>
                      {event.title}
                    </Typography>
                    <Box
                      display='inline-flex'
                      alignItems='center'
                      color='var(--light-text-color)'
                    >
                      <LocationOnIcon
                        sx={{ width: '20px', marginLeft: '-5px' }}
                      />
                      <Typography
                        variant='caption'
                        display='flex'
                        color='var(--light-text-color)'
                      >
                        {event.location}
                      </Typography>
                    </Box>
                    <br />
                    <Box
                      display='inline-flex'
                      alignItems='stretch'
                      color='var(--light-text-color)'
                    >
                      <IconButtonStyled
                        sx={{ width: '30px', marginLeft: '-8px' }}
                      >
                        <CalendarSvg />
                      </IconButtonStyled>
                      <Typography
                        variant='caption'
                        display='flex'
                        color='var(--light-text-color)'
                      >
                        {event.date}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 5 }} textAlign='right'>
                    <Button
                      className='event-button'
                      type={BUTTON_TYPE.SUBMIT}
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      id={event.id}
                      text={event.status}
                      disabled={disabledButtons[event.id]}
                      minwidth={100}
                      onClick={(e: any) => EventButton(event.id)}
                      width='auto'
                    />
                  </Grid>
                </Grid>
              </CardStyled>
            </Grid>
          ))}
        </Grid>
      </CardStyled>
    </UserContainer>
  );
};

export default ViewMoreEvent;
