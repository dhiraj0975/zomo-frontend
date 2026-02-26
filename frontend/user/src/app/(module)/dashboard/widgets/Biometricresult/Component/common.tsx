import CardStyled from '@/components/Card';
import ChipStyled from '@/components/Chip';
import { useTranslation } from '@/contexts/LangContext';
import { RootState, useSelector } from '@/redux/store';
import { lightenHexColor } from '@common/helpers/colors';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import moment from 'moment';

export const RiskBar = ({ data, regionColor }: any) => {
  const { t } = useTranslation();
  if (!data) return null;

  const segments = [
    {
      key: 'part1',
      percent: data.part1,
      region: data.part1val,
      tick: data.tick1,
      tickLabel: data.tick1val,
    },
    {
      key: 'part2',
      percent: data.part2,
      region: data.part2val,
      tick: data.tick2,
      tickLabel: data.tick2val,
    },
    {
      key: 'part3',
      percent: data.part3,
      region: data.part3val,
      tick: data.tick3,
      tickLabel: data.tick3val,
    },
    {
      key: 'part4',
      percent: data.part4,
      region: data.part4val,
      tick: data.tick4,
      tickLabel: data.tick4val,
    },
  ]?.filter((seg) => seg?.percent > 0);
  let cumulative = 0;

  return (
    <Box width='100%' position='relative'>
      {/* Graph */}
      <Box display='flex'>
        {_map(segments, (seg, index) => {
          const isFirst = index === 0;
          const isLast = index === segments?.length - 1;

          const start = cumulative;
          cumulative += seg.percent;

          const isActive =
            data.value2per >= start && data.value2per <= cumulative;
          const labelColor = regionColor?.[seg.region] || '#ccc';
          const segmentBox = {
            flexBasis: `${seg?.percent}%`,
            position: 'relative',
            textAlign: 'center',
          };

          const colorSegment = {
            height: {
              xs: isActive ? 10 : 6,
              sm: isActive ? 10 : 6,
              md: isActive ? 12 : 8,
            },
            mt: isActive ? '-2px' : 0,
            backgroundImage:
              'linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.2))',
            backgroundColor: labelColor || 'transparent',
            borderTopLeftRadius: isFirst ? '100px' : 0,
            borderBottomLeftRadius: isFirst ? '100px' : 0,
            borderTopRightRadius: isLast ? '100px' : 0,
            borderBottomRightRadius: isLast ? '100px' : 0,
          };
          const labelDot = {
            width: '1px',
            height: '0.2em',
            borderRadius: '50%',
            // backgroundColor: labelColor || 'transparent',
            display: 'block',
            margin: '0 auto',
          };

          return (
            <Box key={index} sx={segmentBox}>
              {/* Color Segment */}
              <Box sx={colorSegment} />
              {/* Label */}
              {seg?.tickLabel && seg?.percent !== 0 && (
                <Box textAlign='center'>
                  <span style={labelDot} />
                  <Typography
                    fontSize='0.75rem'
                    fontWeight={isActive ? 600 : 400}
                    color={labelColor || 'inherit'}
                  >
                    {t(seg?.tickLabel)}
                  </Typography>
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export const BiometricCard = ({ data, item, isSub = false }: any) => {
  const { t } = useTranslation();
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  {
    const labelColor = item?.data?.color || '#eee';
    const lighterColor =
      labelColor === '#ccc' || labelColor === '#eee'
        ? '#f5f5f5'
        : lightenHexColor(labelColor, theme === 'dark' ? 70 : 92);
    const goalColor = item?.data?.color || '#eee';
    const riskColor = item?.data?.TableColor || '#eee';
    const lightColorForChip = lightenHexColor(riskColor, 70);
    const lightColorForGoalChip = lightenHexColor(goalColor, 70);

    const bioValue = [
      {
        label: 'Test 1',
        date: item?.data?.date1
          ? moment(item.data.date1).format('MM/DD/YYYY')
          : '---',
        value: item?.data?.value1 || '',
      },
      {
        label: 'Test 2',
        date: item?.data?.date2
          ? moment(item.data.date2).format('MM/DD/YYYY')
          : '---',
        value: item?.data?.value2 || '',
      },
      {
        label: 'Goal',
        value: item?.data?.Goalstatus || '---',
      },
    ];

    return (
      <Box
        sx={{
          background: `linear-gradient(
            255.32deg,
            ${lighterColor} -50%,
            var(--fitness-cards-background-color) 90%
          )`,
          backdropFilter: 'blur(20px)',
        }}
        height={'100%'}
        border={`1px solid ${labelColor}`}
        borderColor={labelColor}
        borderRadius={1}
      >
        <CardStyled
          width='100%'
          height='auto'
          mb={0.5}
          backgroundColor='transparent'
          radius={8}
          textColor='inherit'
          p={'0rem'}
        >
          <Stack
            flexDirection='row'
            alignItems={'center'}
            justifyContent='space-between'
            p={'0.875rem 1rem'}
            borderBottom={`1px solid ${labelColor}`}
          >
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{
                sm: 1,
                md: 1.5,
              }}
              alignItems={{
                sm: 'flex-start',
                md: 'center',
              }}
            >
              <Typography fontSize='1rem' fontWeight='500'>
                {item?.biometricsList?.biometric}
              </Typography>
              {item?.data?.Tablestatus && (
                <ChipStyled
                  label={item?.data?.Tablestatus}
                  className='optional'
                  backgroundColor={lightColorForChip}
                  textColor={riskColor}
                  width='fit-content'
                />
              )}
            </Stack>
            {item?.status && (
              <ChipStyled
                label={item?.data?.status}
                className={'optional'}
                backgroundColor={lightColorForGoalChip}
                textColor={goalColor}
                height={'24px'}
              />
            )}
          </Stack>
          <Stack
            p={'0.875rem 1rem'}
            justifyContent={'space-between'}
            direction={{ sm: 'column', md: 'row' }}
            width={'100%'}
            gap={2}
          >
            <Box flexGrow={1}>
              <Grid container spacing={isSub ? 1 : 2} mt={1}>
                {_map(bioValue, (bio, i) => {
                  const isLast = i === bioValue?.length - 1;

                  return (
                    <Grid size={4} key={i}>
                      {/* Label */}
                      <Typography
                        fontSize='0.875rem'
                        color='var(--light-color)'
                        mb={0.25}
                      >
                        {t(bio?.label)}
                      </Typography>

                      {/* Value */}
                      <Typography
                        fontSize='1.25rem'
                        fontWeight={600}
                        component='div'
                      >
                        {bio?.value || '-'}

                        {/* Date only for non-last items */}
                        {!isLast && bio.date && bio.date !== '---' && (
                          <Typography
                            fontSize='0.875rem'
                            color='var(--light-color)'
                            component='span'
                          >
                            {' '}
                            ({bio.date})
                          </Typography>
                        )}

                        {!isLast && bio.label === 'Goal' && bio.value && (
                          <Typography
                            fontSize='0.875rem'
                            color='var(--light-color)'
                            component={'span'}
                          >
                            {' '}
                            ({bio?.value}){' '}
                          </Typography>
                        )}
                      </Typography>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>

            <Box
              display='flex'
              alignItems='flex-end'
              width={{
                sm: '100%',
                md: isSub ? 280 : 400,
              }}
              minWidth={{ sm: '100%', md: isSub ? 280 : 400 }}
            >
              <RiskBar data={item?.data} regionColor={data?.regionColor} />
            </Box>
          </Stack>
        </CardStyled>
      </Box>
    );
  }
};
