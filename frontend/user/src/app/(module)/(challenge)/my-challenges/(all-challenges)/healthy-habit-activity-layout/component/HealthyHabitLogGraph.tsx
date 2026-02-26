import styled from '@emotion/styled';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import CircularChart from '@/components/CircularChart';
import Typography from '@mui/material/Typography';
import { Fragment } from 'react';
import { getSingularPluralLabel } from '@common/helpers/defaults';
import { useTranslation } from '@/contexts/LangContext';

const slideInFromBottom = `
  @keyframes slideInFromBottom {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

const slideOutToBottom = `
  @keyframes slideOutToBottom {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(100%);
      opacity: 0;
    }
  }
`;
const StyledDiv = styled.div`
  ${slideInFromBottom}
  ${slideOutToBottom}

  background-color: var(--card-background-color);
  padding: 16px;
  border-radius: 12px;
  height: 100%;
  text-align: center;
  animation: slideInFromBottom 0.3s ease forwards;

  &.hidden {
    animation: slideOutToBottom 0.3s ease forwards;
  }
`;
const HealthyHabitLogGraph: any = ({
  value,
  text,
  strokeDasharray,
  strokeColor,
  perValue,
  data,
  chData,
}: any) => {
  const { t } = useTranslation();

  return (
    <Stack height={'100%'} justifyContent={'space-around'}>
      <CircularChart
        value={value}
        text={text}
        textTop='45%'
        strokeColor='var(--theme-color)'
        width='240px'
        height='240px'
        margin='8px auto 0'
        PercentageSize='1.875rem'
        textSize='1rem'
        perValue={perValue}
        SecondarytextTop='55%'
        percentageIcon='none'
        strokeBg={'var(--theme-opacity-20)'}
      />
      <Grid container spacing={2} mt={2}>
        <Grid size={{ xs: 12 }}>
          <StyledDiv>
            <Typography
              fontSize='1.375rem'
              fontWeight={600}
              color='var(--theme-color)'
            >
              {chData?.EarnTotalProgress || 0}{' '}
              <Typography
                component='span'
                fontSize='1rem'
                fontWeight={400}
                color='var(--module-card-light-text-color)'
                textTransform={'capitalize'}
              >
                {getSingularPluralLabel(
                  chData?.EarnTotalProgress,
                  data?.sc?.tr_totalgoaltype === 'points'
                    ? t('Points Required')
                    : t('Miles Required'),
                  data?.sc?.tr_totalgoaltype === 'points'
                    ? t('Point Required')
                    : t('Mile Required')
                )}
              </Typography>
            </Typography>
          </StyledDiv>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default HealthyHabitLogGraph;
