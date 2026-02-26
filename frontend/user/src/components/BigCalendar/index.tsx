'use client';
import { Fragment, useEffect, useState } from 'react';
import { Calendar, DateLocalizer, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import CustomToolBar from './CustomToolBar';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import ZomoLoadingScreen from '../Zomo_Loading';
import { useErrorToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import ModalStyled from '@/components/Modal';
import { EventViewIcon } from '@/images/common/comminSvgFile';

const localizer = momentLocalizer(moment);

const StyledCalendar = styled(Calendar)<{ height: string; maxHeight?: string }>`
  ${SCREEN_SOLUTION.MOBILE} {
    .rbc-date-cell {
      padding-right: 0 !important;
      padding-top: 10px !important;
      text-align: center !important;
    }

    .rbc-event-content {
      text-align: center;
    }

    .rbc-event {
      background-color: transparent;
    }
  }

  @media (min-width: 640px) {
    .rbc-event {
      background-color: var(--primary-button-background-color);
    }
  }

  .rbc-row-segment {
    pointer-events: none;
  }

  .rbc-month-view {
    border-radius: 12px;
  }

  .rbc-event-content {
    white-space: wrap;
  }

  .rbc-today {
    background-color: var(--primary-button-back-opacity);
  }

  .rbc-day-bg:hover {
    background-color: var(--primary-button-background-color);
    opacity: 0.6;
    cursor: pointer;
  }

  .rbc-date-cell {
    padding-right: 10px;
    padding-top: 10px;
  }

  .rbc-off-range-bg {
    background: #e6e6e64a;
  }

  .rbc-button-link {
    user-select: none;
  }
`;

interface Props {
  defaultDate: any;
  onSelectSlot: (slotInfo: any) => void;
  calendarData: any;
  onNavigate?: (date: Date) => void;
  maxHeight?: string;
  height?: string;
  fontSize?: string;
  width?: any;
}

interface Activity {
  date: string;
  activityName: string;
  totalSteps: number;
  totalCalories: number;
}

const Index: React.FC<Props> = ({
  defaultDate,
  onSelectSlot,
  calendarData,
  onNavigate,
  fontSize = '0.875rem',
}) => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const errorToast = useErrorToast('error');

  const [currentDate, setCurrentDate] = useState(defaultDate || new Date());

  const [eventDetailsModalOpen, setEventDetailsModalOpen] =
    useState<any>(false);
  const [events, setEvents] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true);
    const formattedEvents = _map(calendarData, (data: Activity) => ({
      id: data?.date,
      title: t('Activity'), // Required, even if unused
      start: moment(data?.date).startOf('day').toDate(),
      end: moment(data?.date).endOf('day').toDate(),
      raw: data, // Pass full object for use in custom event renderer
    }));
    setEvents(formattedEvents);
    setLoading(false);
  }, [calendarData]);

  const handleSelectSlot = (slotInfo: any) => {
    if (slotInfo?.start > moment().toDate()) {
      errorToast(t('You cannot select future dates.'));
      return;
    }
    setSelectedDate(slotInfo?.start);
    onSelectSlot(slotInfo);
  };

  const handleNavigate = (date: Date) => {
    setCurrentDate(date);
    if (onNavigate) {
      onNavigate(date);
    }
  };

  const CustomEvent = ({ event }: any) => {
    const data = event.raw;
    const isSelected =
      selectedDate && moment(data?.date).isSame(selectedDate, 'day');

    return isMobile ? (
      <EventViewIcon
        color={isSelected ? '#fff' : 'var(--primary-button-background-color)'}
        onClick={() => {
          setEventDetailsModalOpen(data);
          handleSelectSlot({ start: data?.date });
        }}
      />
    ) : (
      <Box>
        <Typography color='#fff' sx={{ fontSize }}>
          {`${t('Steps')}: ${data?.totalSteps?.toLocaleString()}`}
        </Typography>
        <Typography color='#fff' sx={{ fontSize }}>
          {`${t('Calories')}: ${data?.totalCalories?.toLocaleString()}`}
        </Typography>
      </Box>
    );
  };

  if (loading) {
    return <ZomoLoadingScreen />;
  }

  const customFormats = {
    weekdayFormat: (
      date: Date,
      culture?: string,
      localizer?: DateLocalizer | any
    ) => t(localizer.format(date, 'dddd', culture)),
    monthHeaderFormat: (date: Date, culture?: string, localizer?: any) => {
      const month = localizer.format(date, 'MMMM', culture);
      const year = localizer.format(date, 'YYYY', culture);

      return `${t(month)} ${year}`;
    },
  };

  return (
    <Fragment>
      {isMobile && (
        <Typography
          fontSize={14}
          textAlign='center'
          color='var(--primary-button-background-color)'
          marginBottom={2}
        >
          {t('Note: Long-press on a date to select it')}.
        </Typography>
      )}
      <Box height={{ xs: 350, sm: 600 }}>
        {isMobile && (
          <ModalStyled
            title='View Details'
            open={eventDetailsModalOpen}
            onClose={() => setEventDetailsModalOpen(false)}
            closeButton
            width='auto'
            breakPoints={700}
          >
            <Box
              sx={{
                span: {
                  display: 'inline-block',
                  width: '80px',
                },
              }}
            >
              <Typography
                marginBottom={1}
                color='var(--primary-button-background-color)'
                sx={{
                  fontSize: 16,
                }}
              >
                <span>{t('Steps')} :</span>
                {eventDetailsModalOpen?.totalSteps?.toLocaleString()}
              </Typography>
              <Typography
                color='var(--primary-button-background-color)'
                sx={{
                  fontSize: 16,
                }}
              >
                <span>{t('Calories')} :</span>
                {eventDetailsModalOpen?.totalCalories?.toLocaleString()}
              </Typography>
            </Box>
          </ModalStyled>
        )}
        <StyledCalendar
          date={currentDate}
          views={['month']}
          defaultView='month'
          localizer={localizer}
          height='100%'
          onSelectSlot={handleSelectSlot}
          onNavigate={handleNavigate}
          formats={customFormats}
          components={{
            toolbar: CustomToolBar,
            event: CustomEvent,
          }}
          events={events}
          dayPropGetter={(date) => {
            if (selectedDate && moment(date).isSame(selectedDate, 'day')) {
              return {
                style: {
                  backgroundColor: 'var(--primary-button-background-color)',
                  color: '#fff',
                  opacity: 0.8,
                },
              };
            }
            return {};
          }}
          selectable
        />
      </Box>
    </Fragment>
  );
};

export default Index;
