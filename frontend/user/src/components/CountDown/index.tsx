import useCountdown from '@/hooks/useCountdown';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

const CountDown = ({ date }: { date: string }) => {
  const { days, hours, minutes, seconds } = useCountdown(date);

  const { t } = useTranslation();
  const { user } = useAuth();

  const renderTime = (time: string | number, label: any) => {
    return (
      <Stack alignItems={'center'} gap={1.5}>
        <Typography
          variant='h1'
          fontSize={'2.25rem'}
          fontWeight={700}
          lineHeight={'100%'}
          color={'var(--theme-color)'}
          whiteSpace={'nowrap'}
        >
          {time}
        </Typography>
        <Typography
          fontWeight={400}
          textTransform='uppercase'
          whiteSpace={'nowrap'}
        >
          {t(label)}
        </Typography>
      </Stack>
    );
  };

  return (
    <Stack direction={'row'} gap={{ xs: 1, xl: '0.75rem' }} mt={2}>
      {renderTime(days, 'Days')}
      <Typography fontWeight={600} color={'var(--theme-color)'} mt={0.5}>
        :
      </Typography>
      {renderTime(hours, 'Hours')}
      <Typography fontWeight={600} color={'var(--theme-color)'} mt={0.5}>
        :
      </Typography>
      {renderTime(minutes, 'Minutes')}
      <Typography
        fontWeight={600}
        color={'var(--theme-color)'}
        mt={0.5}
        visibility='hidden'
      >
        :
      </Typography>
      {renderTime(user?.timezone_alias || 'UTC', 'Timezone')}
    </Stack>
  );
};

export default CountDown;
