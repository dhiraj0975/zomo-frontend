import CardStyled from '@/components/Card';
import CircularChart from '@/components/CircularChart';
import ToolBar from '@/components/ToolBar/ToolBar';
import { useTranslation } from '@/contexts/LangContext';
import Avatar from '@mui/material/Avatar';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Fragment } from 'react';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _empty from 'lodash/isEmpty';
import useAuth from '@/contexts/useAuth';
import _round from 'lodash/round';

const WeightChallenge = ({ data }: any) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  const renderGraph = (data: {
    image: any;
    text: string;
    chartData: any;
    ChartText: any;
    myDetails?: boolean;
  }) => {
    return (
      <Grid container alignItems={'center'} spacing={{ xs: 1.75, md: 3 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <ListItem
            disableGutters
            disablePadding
            sx={{ gap: { xs: 1, md: 1.75 } }}
          >
            <ListItemAvatar sx={{ minWidth: 0 }}>
              <Avatar
                sx={{
                  width: { xs: 40, md: 60 },
                  height: { xs: 40, md: 60 },
                }}
                alt='Profile Picture'
                src={data?.image}
              />
            </ListItemAvatar>
            <ListItemText
              slotProps={{
                primary: {
                  sx: {
                    fontSize: '1.125rem',
                    fontWeight: 500,
                  },
                },
              }}
              primary={data?.text || ''}
            />
          </ListItem>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack direction='row' gap={{ xs: 1, md: 1.75 }} alignItems='center'>
            <CircularChart
              value={
                data?.chartData > 100
                  ? 100
                  : (data?.chartData > 0 && _round(data?.chartData, 2)) || 0
              }
              strokeColor={'var(--progress-bar-color)'}
              width={isMobile ? '90px' : '105px'}
              height={isMobile ? '90px' : '105px'}
              margin='0'
            />
            <Typography fontSize='1rem' fontWeight={400}>
              {data?.myDetails ? t('My Pounds Lost') : t('Total Pounds Lost')} :{' '}
              {''}
              {data?.ChartText || 0} {t('Lbs')}
            </Typography>
          </Stack>
        </Grid>
      </Grid>
    );
  };

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='weight-challenge'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
      />
      <Stack gap={{ xs: 1.75, md: 3 }}>
        {data?.ch?.bio_challenge_type === 'Weight_progress' ? (
          <Fragment>
            {data?.sc?.team === 1
              ? renderGraph({
                  image: data?.data?.userData?.user?.profile_image,
                  text: data?.data?.userData?.user?.name,
                  chartData: data?.data?.userData?.weightloosper,
                  ChartText: data?.data?.mypoundlost,
                  myDetails: true,
                })
              : renderGraph({
                  image: user?.profile_image,
                  text: user?.full_name,
                  chartData: data?.data?.userData?.weightloosper,
                  ChartText: data?.data?.mypoundlost,
                  myDetails: true,
                })}
            {data?.data?.myTeamDetails &&
              !_empty(data?.data?.myTeamDetails) &&
              renderGraph({
                image: data?.data?.myTeamDetails?.logo,
                text: `${t('Team')}: ${data?.data?.myTeamDetails?.tname}`,
                chartData: data?.data?.myTeamDetails?.weightloosper,
                ChartText: parseInt(data?.data?.myTeamDetails?.weightloss) || 0,
                myDetails: false,
              })}
            {data?.data?.myGroupDetails &&
              !_empty(data?.data?.myGroupDetails) &&
              renderGraph({
                image: data?.data?.myGroupDetails?.logo,
                text: `${t('Group')}: ${data?.data?.myGroupDetails?.name}`,
                chartData: data?.data?.myGroupDetails?.weightloosper,
                ChartText:
                  parseInt(data?.data?.myGroupDetails?.weightloss) || 0,
                myDetails: false,
              })}
          </Fragment>
        ) : (
          renderGraph({
            image: user?.profile_image,
            text: user?.full_name,
            chartData: data?.data?.userData?.weightloosper,
            ChartText: data?.data?.mypoundlost,
            myDetails: true,
          })
        )}
      </Stack>
    </CardStyled>
  );
};

export default WeightChallenge;
