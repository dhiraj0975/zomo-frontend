import React from 'react';
import { styled } from '@mui/material/styles';
import ToolBar from '@/components/ToolBar/ToolBar';
import CardStyled from '@/components/Card';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import ProgressBar from '@/components/ProgressBar';
import { RootState, useSelector } from '@/redux/store';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import UsersListing from '../ParticipationSummary/UsersListing';
import _isEmpty from 'lodash/isEmpty';
import _map from 'lodash/map';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { keyframes } from '@mui/material/styles';

const StyledGrid = styled(Grid)`
  position: relative;
  padding: 1rem;
  border: 1px solid var(--bar-chart-border-color);
  border-radius: 12px;
`;

const StyledChip = styled(Box)<{
  borderRadius: string;
  padding: string;
  width: string;
  bgcolor: string;
}>(({ borderRadius, padding, width, bgcolor }) => ({
  position: 'absolute',
  top: '16px',
  right: '16px',
  borderRadius: borderRadius,
  padding: padding,
  width: width,
  backgroundColor: bgcolor,
}));

const StyledBox = styled(Box)({
  border: '1px solid var(--bar-chart-border-color)',
  backgroundColor: 'var(--transparent)',
  padding: '24px',
  borderRadius: '12px',
  width: '100%',
  height: '100%',
});

const shine = keyframes`
  from {
    text-shadow: 0 0 4px var(--theme-opacity-20), 0 0 8px var(--theme-opacity-20), 0 0 12px var(--theme-opacity-20);
    color: var(--theme-opacity-20);
  }
  to {
    text-shadow: 0 0 8px var(--theme-opacity-20), 0 0 16px var(--theme-opacity-20), 0 0 24px var(--theme-opacity-20);
    color: var(--theme-color);
  }

`;

const ShinyIcon = styled(EmojiEventsIcon)(({ theme }) => ({
  verticalAlign: 'middle',
  fontSize: '18px',
  color: 'var(--theme-opacity-20)',
  animation: `${shine} 1.5s ease-in-out infinite alternate`,
}));

const Loading = () => {
  return (
    <Stack direction={'row'} gap={3}>
      {_map([...Array(3)], (_, index) => (
        <StyledBox key={index}>
          <Stack direction={'row'} gap={1} marginBottom={{ xs: 1.75, md: 2 }}>
            <Skeleton variant='rectangular' width='24px' height='24px' />
            <Skeleton
              variant='rectangular'
              width='100%'
              height='24px'
              sx={{ borderRadius: '8px' }}
            />
          </Stack>
          <Skeleton
            variant='rectangular'
            height={'24px'}
            width={'100%'}
            sx={{ borderRadius: '8px' }}
          />
        </StyledBox>
      ))}
    </Stack>
  );
};

const CurrentPoint: React.FC<{}> = ({}) => {
  const { t } = useTranslation();
  const {
    topLeaderBoardData,
    widgetStatusData,
    campaignCurrentPointsData,
    campaignCurrentPointsLoading,
  } = useSelector((state: RootState) => state.dashboardReducer);

  const mergedRewards: any[] = Object.values(
    campaignCurrentPointsData?.rewards || {}
  ).reduce((acc: any[], curr) => acc.concat(curr), []);

  return (
    <CardStyled width='100%' height='auto'>
      <Box className='portlet'>
        <ToolBar
          currentTitle='Current Points'
          isViewall={widgetStatusData?.currentpoint === '1' ? true : false}
          href='/incentive-summary'
          customName='Activity Overview'
        />

        {_isEmpty(campaignCurrentPointsData?.rewards) &&
        !campaignCurrentPointsLoading ? (
          <>
            <Typography
              variant='body1'
              fontWeight={400}
              color='var(--module-card-light-text-color)'
              textAlign='center'
              mt={0.3}
              textTransform={'capitalize'}
            >
              {t('No current points data available')}
            </Typography>
          </>
        ) : campaignCurrentPointsLoading ? (
          <Loading />
        ) : (
          <Grid
            container
            spacing={{
              lg: 2,
              md: 1,
              sm: 1,
              xs: 1,
            }}
            sx={{
              pb: 0.5,
              height: '100%',
            }}
          >
            {_map(mergedRewards, (item: any, index: number) => {
              const isCompleted = _map(
                item?.currentPoints,
                (point: any) => point?.avg_total_complete_point
              ).every((val) => val === 100);

              return (
                <StyledGrid
                  key={index}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 6,
                    lg: 6,
                    xl: 6,
                  }}
                >
                  <StyledChip
                    borderRadius='3px'
                    padding='0.1rem 0.750rem'
                    width={'fit-content'}
                    bgcolor={isCompleted ? 'var(--theme-color)' : '#FFE0B2'}
                  >
                    <Typography
                      variant='caption'
                      textAlign={'center'}
                      color={isCompleted ? 'var(--white-color)' : '#BF6300'}
                    >
                      {isCompleted ? t('Completed') : t('In Progress')}
                    </Typography>
                  </StyledChip>
                  <Typography
                    fontSize={'1rem'}
                    fontWeight={500}
                    mb={'0.5rem'}
                    color={'var(--theme-color)'}
                    maxWidth={'80%'}
                  >
                    {item?.reward_name}{' '}
                    <Typography
                      component={'span'}
                      fontSize={'0.875rem'}
                      fontWeight={400}
                      color={'var(--icon-default-color)'}
                    >{`(${item?.tab_titled})`}</Typography>
                  </Typography>
                  <Grid container spacing={2.5}>
                    {_map(item?.currentPoints, (value: any, idx: number) => {
                      const currentPointLength = item?.currentPoints.length;
                      return (
                        <Grid
                          key={idx}
                          size={{ xs: 12, md: currentPointLength > 1 ? 6 : 12 }}
                        >
                          <Typography
                            fontSize={'0.875rem'}
                            mb={'6px'}
                            fontWeight={500}
                          >
                            {value?.name}
                          </Typography>
                          <ProgressBar
                            progress={value?.avg_total_complete_point}
                            borderRadius='5px'
                            height='12px'
                            bottomLeftText={value?.pointCompleted}
                            bottomRightText={value?.required_point}
                            iconBottomRight={
                              isCompleted ? (
                                <ShinyIcon />
                              ) : (
                                <EmojiEventsOutlinedIcon
                                  sx={{
                                    verticalAlign: 'middle',
                                    fontSize: '18px',
                                    color: 'var(--icon-default-color)',
                                  }}
                                />
                              )
                            }
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                </StyledGrid>
              );
            })}
          </Grid>
        )}

        {widgetStatusData?.PointsLeaderboard === '1' &&
          localStorage.getItem('pointsLeaderboardPopupStatus') === '1' && (
            <Box marginTop={3}>
              <ToolBar
                currentTitle={`${t('Points Leaderboard for')} ${
                  topLeaderBoardData?.campaignName
                }`}
                isViewall={false}
              />

              <Box
                className='overflow-y'
                sx={{
                  maxHeight: { xs: '120px', md: '100%' },
                }}
              >
                <UsersListing />
              </Box>
            </Box>
          )}
      </Box>
    </CardStyled>
  );
};

export default CurrentPoint;
