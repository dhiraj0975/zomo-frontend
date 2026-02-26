import React, { Fragment } from 'react';
import _size from 'lodash/size';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import ChipStyled from '@/components/Chip';
import { useTranslation } from '@/contexts/LangContext';
import _map from 'lodash/map';
import ProgressBar from '@/components/ProgressBar';
import _slice from 'lodash/slice';
import { SCREEN_SOLUTION, UNDEFINED } from '@common/constants/defaults';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import { Router } from 'next/router';
import { useRouter } from 'next/navigation';

const MyPlans = ({ widgetLoading, data }: any) => {
  const { t } = useTranslation();
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  const progressBarStyled = (item: any) => {
    return (
      <Fragment>
        <Typography
          fontWeight='400'
          lineHeight={1.5}
          color='var(--body-text-color)'
          mb={0.5}
          mt={0.5}
        >
          {item?.plan_msg}
        </Typography>
        <ProgressBar
          progress={item?.jup?.progress}
          borderRadius='5px'
          height='5px'
          rightText={`${item?.jup?.progress}% ${t('Completed')}`}
          trColor={'var(--progress-bar-color)'}
        />
      </Fragment>
    );
  };

  return (
    <CardStyled width='100%' height='100%'>
      <ToolBar
        currentTitle='My Plans'
        href='/plans'
        isViewall={_size(data?.data) > 3 ? true : false}
        customName='View All Plans'
      />
      {widgetLoading ? (
        <Grid container spacing={3}>
          {_map([1, 2, 3], (item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height='197px'
                sx={{ borderRadius: '12px' }}
              />
            </Grid>
          ))}
        </Grid>
      ) : data?.my_plans_flag === 1 ? (
        <Stack>
          <Typography
            variant='body1'
            fontWeight={400}
            color='var(--module-card-light-text-color)'
            textAlign='center'
            mt={0.3}
            textTransform={'capitalize'}
          >
            {t('no plan started yet')}
          </Typography>
        </Stack>
      ) : data?.data?.length === 0 ||
        data?.data === UNDEFINED ||
        data?.data === null ? (
        <Stack>
          <Typography
            variant='body1'
            fontWeight={400}
            color='var(--module-card-light-text-color)'
            textAlign='center'
            mt={0.3}
            textTransform={'capitalize'}
          >
            {t('No Plans Available')}
          </Typography>
        </Stack>
      ) : (
        <Box className={'overflow-y'}>
          <Grid container spacing={{ xs: 1.75, md: 3 }}>
            {_map(_slice(data?.data, 0, 3), (item: any, index: any) => (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 6,
                  lg: 4,
                }}
                key={index}
                sx={{
                  backgroundColor: 'var(--module-card-back-color)',
                  borderRadius: '12px',
                }}
              >
                <Grid
                  container
                  spacing={{ xs: 1.5, md: 2 }}
                  padding={{ xs: 2, md: 3 }}
                  sx={{
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    router.push(`/plans/${item?.id}`);
                  }}
                >
                  <Grid
                    size={{ xs: 3, md: 4 }}
                    display={'flex'}
                    alignItems={'center'}
                    justifyContent={'center'}
                  >
                    <FallBackImg
                      src={item?.icon}
                      alt='Plan'
                      width={135}
                      height={149}
                      sx={{
                        borderRadius: '8px',
                        width: '100%',
                        height: 'auto',
                      }}
                    />
                  </Grid>
                  <Grid size={{ xs: 9, md: 8 }}>
                    <Typography fontWeight={400} mb={0.5}>
                      {item?.name}
                    </Typography>
                    <ChipStyled
                      label={item?.plan_label}
                      className={
                        item?.jup?.progress >= 100 ? 'completed' : 'optional'
                      }
                      minheight='20px'
                      height='20px'
                      lineheight={1.5}
                    />
                    {!isMobile && progressBarStyled(item)}
                  </Grid>

                  {isMobile && (
                    <Grid size={{ xs: 12 }} spacing={{ xs: 1, md: 2 }}>
                      {progressBarStyled(item)}
                    </Grid>
                  )}
                </Grid>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </CardStyled>
  );
};

export default MyPlans;
