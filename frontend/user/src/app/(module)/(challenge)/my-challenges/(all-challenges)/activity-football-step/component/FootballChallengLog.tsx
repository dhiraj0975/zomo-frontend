import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import Stack from '@mui/material/Stack';
import { useTranslation } from '@/contexts/LangContext';
import CardStyled from '@/components/Card';
import ControlledAccordions from '@/components/Accordion';
import { useState } from 'react';
import styled from '@emotion/styled';
import { getSingularPluralLabel } from '@common/helpers/defaults';

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  border-radius: 6px;
  padding: 20px 12px;
  min-width: 85px;
  height: 130px;
  border-radius: 6px;
  background-color: var(--theme-opacity-4);
`;

const FootballChallengeTeam = ({ getc }: any) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<string | false>(false);
  const { sc, data } = getc;
  const totalYards = getc.data.teamyards % 100;

  const getButtonClass = (yard: number) => totalYards >= yard; // Directly return the boolean

  const handleChange =
    (panel: string) => (_event: any, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };
  return (
    <Grid container spacing={{ xs: 3, md: 6 }} marginTop={0}>
      <Grid size={{ xs: 12, md: 8 }}>
        <Typography
          variant='h3'
          fontWeight={500}
          mb={'20px'}
          color='var(--theme-color)'
        >
          {`${data?.myTeamDetails?.tname || ''} ${t('My Progress')}`}
        </Typography>
        <Stack
          direction='row'
          className='overflow-x-auto'
          justifyContent='space-between'
          spacing={{ xs: 1, md: 1.75 }}
        >
          {_map([10, 20, 30, 40, 50, 60, 70, 80, 90, 100], (yard, index) => {
            const isActive = getButtonClass(yard); // Store result to avoid multiple calls
            const backgroundColor = isActive
              ? `linear-gradient(0deg, color-mix(in srgb, var(--theme-color) 100%, #000000c7  100%), var(--theme-color))`
              : 'var(--module-card-back-color)';
            const textColor = isActive ? '#fff' : 'var(--theme-color)';

            return (
              <StyledBox
                key={index}
                height={{ xs: '130px', sm: '130px', md: '250px' }}
                justifyContent={{
                  xs: 'flex-start',
                  sm: 'flex-start',
                  md: 'center',
                }}
                sx={{
                  background: backgroundColor,
                  border: `1px solid ${textColor}`,
                  fontFamily: 'fantasy',
                  marginBottom: '5px !important',
                }}
              >
                <Typography
                  // variant='h2'
                  fontSize={{ xs: '1.375rem', md: '2rem' }}
                  color={textColor}
                  fontWeight='100'
                  letterSpacing='2px'
                >
                  {yard}
                </Typography>
                <Typography
                  variant='h2'
                  color={textColor}
                  fontWeight='100'
                  letterSpacing='2px'
                >
                  {t('Yards')}
                </Typography>
              </StyledBox>
            );
          })}
        </Stack>
        <Typography
          variant='h2'
          fontWeight={500}
          color={'var(--theme-color)'}
          mt={'20px'}
        >
          {/* {t(
            `1 ${
              sc?.yardfrequency.charAt(0).toUpperCase() +
              sc?.yardfrequency.slice(1)
            } Challenge = ${sc?.yard} Yards | 100 Yards =  Touchdown`
          )} */}
          {`1 ${t(
            sc?.yardfrequency.charAt(0).toUpperCase() +
              sc?.yardfrequency.slice(1)
          )} ${t('Challenge')} = ${sc?.yard} ${t(
            `Yards | 100 Yards = Touchdown`
          )}`}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <Typography
          variant='h3'
          fontWeight={500}
          mb={'20px'}
          color='var(--theme-color)'
        >
          {t('Scoreboard')}
        </Typography>

        <Grid container spacing={2} mb={2}>
          <Grid size={{ xs: 8 }}>
            <Typography
              variant='body2'
              fontWeight={500}
              color={'var(--body-text-color)'}
            >
              {getSingularPluralLabel(
                data?.touchdown,
                t('Number of Touchdowns'),
                t('Number of Touchdown')
              )}
            </Typography>
          </Grid>
          <Grid size={{ xs: 4 }}>
            <Typography
              variant={'h3'}
              fontWeight={600}
              color={'var(--theme-color)'}
            >
              {data?.touchdown ?? 0}
            </Typography>
          </Grid>
        </Grid>

        <Box
          height={'100%'}
          maxHeight='270px'
          className='overflow-auto'
          padding={0}
        >
          {_map(data?.stepweeks, (item: any, index: number) => {
            return (
              <ControlledAccordions
                key={index}
                sx={{
                  backgroundColor: item?.current_week
                    ? 'var(--primary-button-back-opacity) !important'
                    : 'var(--card-background-color) !important',
                  boxShadow: 'none',
                  '&::before': {
                    backgroundColor: 'transparent',
                  },
                  '&.Mui-expanded': {
                    margin: '8px 0px !important',
                  },
                  '&& svg': {
                    color:
                      item?.current_week && 'var(--theme-color) !important',
                  },
                  color: item?.current_week && 'var(--theme-color) !important',
                  padding: '0px 1.25rem !important',
                  marginTop: index !== 0 ? '14px' : '2px',
                }}
                id={index + 1}
                fontSize='1.125rem'
                title={`${t('Week')} ${item?.week_no}`}
                expandedPanel={expanded}
                onChange={handleChange}
                defaultExpanded={item?.current_week}
              >
                <Box
                  key={index}
                  display='inline-flex'
                  alignItems='center'
                  gap='6px'
                  flexWrap='wrap'
                  paddingBottom={'16px !important'}
                >
                  {_map(item?.weekData, (step: any, i: number) => {
                    const isGradientBackground = step?.fill_square === 1;

                    return (
                      <Box
                        key={i}
                        color='var(--theme-color)'
                        border='1px solid var(--theme-color)'
                        sx={{
                          background: isGradientBackground
                            ? 'linear-gradient(180deg, color-mix(in srgb, var(--theme-color), #fff 10%), color-mix(in srgb, var(--theme-color), #000 50%))'
                            : 'transparent',
                        }}
                        borderRadius='170px'
                        padding='8px 16px'
                      >
                        <Typography
                          fontSize={'0.75rem'}
                          color={
                            isGradientBackground ? '#fff' : 'var(--theme-color)'
                          }
                        >
                          {step?.day_name}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              </ControlledAccordions>
            );
          })}
        </Box>
      </Grid>
    </Grid>
  );
};

export default FootballChallengeTeam;
