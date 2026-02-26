'use client';

// Libraries
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';

// Material-UI Components
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Common Components
import CardStyled from '@/components/Card';
import Tabs from '@/components/Tabs';
import { keyframes } from '@emotion/react';

// Utils
import { UNDEFINED } from '@common/constants/defaults';

// Contexts
import { useTranslation } from '@/contexts/LangContext';
import FallBackImg from '@/components/FallBackImage/FallBackImg';
import ViewMore from '@/components/ViewMore';
import Skeleton from '@mui/material/Skeleton';

const scrollbarsSx = {
  '&::-webkit-scrollbar': {
    width: '8px !important',
    height: '8px',
    display: 'block !important',
  },
  '&::-webkit-scrollbar-track': {
    borderRadius: '10px',
  },
  '&::-webkit-scrollbar-thumb': {
    background: '#c5c5c5',
    borderRadius: '10px',
  },
  '&::-webkit-scrollbar-thumb:hover': {
    background: '#6d6b6b',
  },
  scrollbarWidth: 'auto',
  msOverflowStyle: 'auto',
};

const bounceDown = keyframes`
  0% {
    opacity: 0;
    transform: translateY(-6px);
  }
  50% {
    opacity: 1;
    transform: translateY(2px);
  }
  100% {
    opacity: 0;
    transform: translateY(8px);
  }
`;

const TokenHistory = ({
  data,
  TokenData,
  givenTokenData,
  earnTokenData,
  getHistoryData,
  loading,
  limit,
  page,
  commentsData,
}: any) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const [showScrollbar, setShowScrollbar] = useState(false);
  const Random_Act_History_tabs = ['Sent Tokens', 'Received Tokens'];

  useEffect(() => {
    getHistoryData(page, activeTab === 0 ? 'given' : 'earn', limit);
  }, [activeTab]);

  const transformedTabs = _map(Random_Act_History_tabs, (label) => ({
    label,
    icon: undefined,
  }));
  const handleTabChange = (value: any) => {
    setActiveTab(value);
  };
  const HistoryTockData = activeTab === 0 ? givenTokenData : earnTokenData;

  return (
    <Box position={'relative'}>
      <CardStyled
        IncardTitle='Tokens History'
        mb='0'
        height='100%'
        scrollbar={showScrollbar ? 'block' : 'none'}
      >
        <Box
          sx={{
            backgroundColor: 'var(--module-card-back-color)',
            borderRadius: '12px',
            padding: '4px',
            marginTop: '24px',
          }}
        >
          <Tabs
            list={transformedTabs}
            activeTab={activeTab}
            alignItems='center'
            orientation='horizontal'
            fontWeight='500'
            Justifycontent='center'
            maxWidth='50%'
            Width='50%'
            gap='0px'
            backgroundColor='var(--card-background-color)'
            handleTabChange={handleTabChange}
            borderRadius='12px'
            minheight={54}
            mb='0px'
            mt='0px'
            hoverEffect={false}
          />
        </Box>

        <Box
          maxHeight={
            data?.sc?.team === 1
              ? 490
              : data?.sc?.team !== 1 && data?.sc?.hide_comment === 1
              ? { xs: 300, sm: 300, md: 690, lg: 555 }
              : 490
          }
          minHeight={
            data?.sc?.team === 1 && data?.sc?.hide_leaderboard !== 0
              ? 'auto'
              : data?.sc?.team !== 1 && data?.sc?.hide_comment === 1
              ? { xs: 300, sm: 300, md: 690, lg: 555 }
              : 490
          }
          height={'100%'}
          overflow={'auto'}
          position={'relative'}
          sx={showScrollbar ? scrollbarsSx : {}}
        >
          {loading ? (
            <Box display='flex' flexDirection='column' gap={2} mt={3}>
              <Skeleton
                variant='rectangular'
                style={{
                  width: '100%',
                  height: '30px',
                  marginBottom: '14px',
                  borderRadius: '8px',
                }}
              />
              <Skeleton
                variant='rectangular'
                style={{
                  width: '100%',
                  height: '30px',
                  marginBottom: '14px',
                  borderRadius: '8px',
                }}
              />
              <Skeleton
                variant='rectangular'
                style={{
                  width: '100%',
                  height: '30px',
                  marginBottom: '14px',
                  borderRadius: '8px',
                }}
              />
            </Box>
          ) : _isEmpty(TokenData) && !loading ? (
            <Typography variant='body1' textAlign='center' mt={3}>
              {t('No Data Available')}
            </Typography>
          ) : (
            _map(HistoryTockData, (data, index) => (
              <Stack
                direction={'row'}
                spacing={2}
                alignItems='center'
                mt={3}
                key={index}
              >
                <Stack direction={'row'} gap={{ xs: 1, md: 1.5 }}>
                  <Box width={'3.75rem'} height={'3.75rem'}>
                    <FallBackImg
                      src={data?.from_user_image}
                      fallbackSrc={'/images/logo/company/avatar_0001.png'}
                      alt='Member Image'
                      height={60}
                      width={60}
                      fallbackSrcSize={{ width: 60, height: 60 }}
                      className='image-border-radius-50'
                      sx={{
                        maxWidth: '3.75rem',
                        maxHeight: '3.75rem',
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography
                      fontWeight={500}
                      sx={{ wordBreak: 'break-word' }}
                    >
                      {activeTab === 1
                        ? data?.to_user_name
                        : data?.from_user_name}{' '}
                      {t(
                        activeTab === 1
                          ? 'received token from'
                          : 'sent token to'
                      )}{' '}
                      <Box
                        component='span'
                        fontWeight={500}
                        sx={{
                          color: 'var(--theme-color)',
                          display: 'inline',
                        }}
                      >
                        {activeTab === 1
                          ? data?.from_user_name
                          : data?.to_user_name}
                      </Box>
                    </Typography>
                    <ViewMore description={data?.t_comment} maxChar={130} />
                  </Box>
                </Stack>
              </Stack>
            ))
          )}
        </Box>
        {TokenData !== UNDEFINED && TokenData?.length < commentsData?.total && (
          <Box
            sx={{
              position: 'absolute',
              bottom: '1.5rem',
              right: '1.5rem',
              boxShadow: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              cursor: 'pointer',
            }}
            onClick={() => {
              getHistoryData(
                page,
                activeTab === 0 ? 'given' : 'earn',
                limit + 5
              );
              setShowScrollbar(true);
            }}
          >
            <Typography
              variant='caption'
              sx={{
                color: 'var(--icon-color)',
                fontWeight: 500,
                textTransform: 'capitalize',
              }}
            >
              {t('Load More Comments')}
            </Typography>
            <Fab
              sx={{
                backgroundColor: 'var(--action-background-color)',
                color: 'var(--icon-color)',
                boxShadow: 'none',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',

                '&:hover': {
                  boxShadow: 'none',
                  backgroundColor: 'var(--icon-color)',
                  color: 'var(--card-background-color)',
                  svg: {
                    color: 'var(--card-background-color) !important',
                    fill: 'var(--card-background-color) !important',
                  },
                },
                width: '32px',
                height: '32px',
              }}
              aria-label='load more'
            >
              <ExpandMoreIcon
                sx={{
                  animation: `${bounceDown} 1.5s ease-in-out infinite`,
                }}
              />
            </Fab>
          </Box>
        )}
      </CardStyled>
    </Box>
  );
};

export default TokenHistory;
