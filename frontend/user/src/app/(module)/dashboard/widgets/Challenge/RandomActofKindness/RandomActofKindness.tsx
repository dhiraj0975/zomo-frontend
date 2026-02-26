import CardStyled from '@/components/Card';
import { Fragment } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import ListItem from '@mui/material/ListItem';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import useMediaQuery from '@mui/material/useMediaQuery';
import ToolBar from '@/components/ToolBar/ToolBar';
import _map from 'lodash/map';
import _find from 'lodash/find';
import styled from '@emotion/styled';
import useAuth from '@/contexts/useAuth';
import Image from 'next/image';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox = styled(Box)`
  padding: 1rem;
  height: 100%;
  background-color: var(--module-card-back-color);
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  flex-direction: column;
`;

const RandomActofKindness = ({ data }: any) => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  const renderList = (widData: any, type: string, isTeam: boolean) => {
    const isMyData = type === 'myData';

    let newData;
    if (isTeam) {
      newData = isMyData ? widData?.data : widData?.data?.myTeamDetails;
    } else {
      newData = widData;
    }

    if (!newData) return null;
    const {
      MyTotalEarnTokensText,
      MyTotalEarnTokens,
      MyTotalGivenTokensText,
      MyTotalGivenTokens,
      TotalLeftTokensText,
      TotalLeftTokens,
      TotalEarnTokensText,
      TotalEarnTokens,
      TotalGivenTokensText,
      TotalGivenTokens,
      TotalLeftTeamGoalText,
      TotalLeftTeamGoal,
      logo,
      tname,
    } = newData;

    const tokenData = isTeam
      ? [
          {
            text: isMyData ? MyTotalEarnTokensText : TotalEarnTokensText,
            value: isMyData ? MyTotalEarnTokens : TotalEarnTokens,
          },
          {
            text: isMyData ? MyTotalGivenTokensText : TotalGivenTokensText,
            value: isMyData ? MyTotalGivenTokens : TotalGivenTokens,
          },
          {
            text: isMyData ? TotalLeftTokensText : TotalLeftTeamGoalText,
            value: isMyData ? TotalLeftTokens : TotalLeftTeamGoal,
          },
        ]
      : [
          {
            text: newData?.data?.MyTotalEarnTokensText,
            value: newData?.data?.MyTotalEarnTokens,
          },
          {
            text: newData?.data?.MyTotalGivenTokensText,
            value: newData?.data?.MyTotalGivenTokens,
          },
          {
            text: newData?.data?.TotalLeftTokensText,
            value: newData?.data?.TotalLeftTokens,
          },
        ];

    const renderTokenCard = (text: string, value: any) => (
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        <StyledBox>
          <Typography
            fontSize='1rem'
            fontWeight={400}
            color='var(--theme-color)'
          >
            {text}
          </Typography>
          <Stack
            alignItems='center'
            direction='row'
            gap={{ xs: 0.5, md: 1 }}
            mt={{ xs: 1, md: 1.5 }}
          >
            <Box
              width={50}
              height={50}
              display='flex'
              alignItems='center'
              justifyContent='center'
            >
              <Image
                src='/images/icons/Token.gif'
                alt='Coin Icon'
                width={100}
                unoptimized
                height={100}
              />
            </Box>
            <Typography
              fontSize='1.25rem'
              color='var(--module-card-light-text-color)'
            >{`x ${value}`}</Typography>
          </Stack>
        </StyledBox>
      </Grid>
    );

    return (
      <Stack gap={{ xs: 1.75, md: 2 }}>
        <ListItem disableGutters sx={{ gap: { xs: 1, md: 1.75 }, padding: 0 }}>
          <ListItemAvatar sx={{ minWidth: 0 }}>
            <Avatar
              sx={{ width: { xs: 40, md: 50 }, height: { xs: 40, md: 50 } }}
              alt='Profile Picture'
              src={
                isMyData
                  ? user?.profile_image ||
                    '/images/logo/company/avatar_0001.png'
                  : logo || '/images/logo/company/avatar_0001.png'
              }
            />
          </ListItemAvatar>
          <ListItemText
            sx={{
              fontSize: '1.125rem',
            }}
            primary={
              isMyData ? user?.full_name : `${t('Team')}: ${tname}` || 'Demo'
            }
          />
        </ListItem>
        <Grid container spacing={{ xs: 1.75, sm: 2 }}>
          {_map(tokenData, ({ text, value }, index) => (
            <Fragment key={index}>{renderTokenCard(text, value)}</Fragment>
          ))}
        </Grid>
      </Stack>
    );
  };

  return (
    <CardStyled width='100%'>
      <ToolBar
        id='random-act-of-kindness'
        currentTitle={data?.challengeDetails?.customname}
        href={`my-challenges/${data?.challengeDetails?.challenge_id}?${data?.ch?.bio_challenge_type}`}
        customName='View Challenge'
        mb={isMobile ? '14px' : '24px'}
      />
      <Stack gap={{ xs: 1.75, md: 3 }}>
        {data?.sc?.team === 1 ? (
          <>
            {renderList(data, 'myData', true)}
            {renderList(data, 'myTeam', true)}
          </>
        ) : (
          renderList(data, 'myData', false)
        )}
      </Stack>
    </CardStyled>
  );
};

export default RandomActofKindness;
