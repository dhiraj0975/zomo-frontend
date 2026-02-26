'use client';

import CardStyled from '@/components/Card';
import ToolBar from '@/components/ToolBar/ToolBar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import useMediaQuery from '@mui/material/useMediaQuery';

import _map from 'lodash/map';
import _slice from 'lodash/slice';
import _size from 'lodash/size';

import { useTranslation } from '@/contexts/LangContext';
import {
  DATA_NOT_FOUND,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import LocalPhoneOutlinedIcon from '@mui/icons-material/LocalPhoneOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import { Email } from '@mui/icons-material';
import { ClockIcon } from '@mui/x-date-pickers';
import ViewMore from '@/components/ViewMore';
import styled from '@emotion/styled';

const StyledBox = styled(Box)({
  border: '1px dashed var(--border-color-light)',
  backgroundColor: 'var(--transparent)',
  padding: '24px',
  borderRadius: '12px',
  width: '100%',
  height: '100%',
});

const Loading = () => {
  return (
    <Stack direction={'row'} gap={3}>
      {_map([...Array(3)], (_, index) => (
        <StyledBox key={index}>
          <Skeleton
            variant='rectangular'
            width='100%'
            height='25px'
            sx={{ borderRadius: '8px', marginBottom: { xs: 1.75, md: 2 } }}
          />
          <Stack gap={1}>
            {_map([...Array(3)], (_, index) => (
              <Stack direction={'row'} gap={1} key={index} width={'100%'}>
                <Skeleton
                  variant='rectangular'
                  height={'20px'}
                  width={'20px'}
                />
                <Skeleton
                  variant='rectangular'
                  width='60%'
                  height='20px'
                  sx={{ borderRadius: '8px' }}
                />
              </Stack>
            ))}
          </Stack>
        </StyledBox>
      ))}
    </Stack>
  );
};

const Support = ({ data, mainLoading }: any) => {
  const { t } = useTranslation();
  const mailicon = `/images/icons/email.svg`;
  const usericon = `/images/icons/user_data.svg`;
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);

  return (
    <CardStyled width='100%'>
      <ToolBar
        currentTitle='Support'
        href='./support'
        isViewall={_size(data) >= 3 ? true : false}
        customName='View All Support Info'
      />
      <Box
        // maxHeight='280px'
        minHeight='80px'
        height='100%'
        className='overflow-y'
      >
        {mainLoading ? (
          <Loading />
        ) : data === UNDEFINED || !data ? (
          <Stack>
            <Typography
              variant='h6'
              fontWeight={400}
              color='var(--body-text-color)'
              textAlign='center'
              mt={3}
            >
              {t('NO_RECORD_FOUND', DATA_NOT_FOUND)}
            </Typography>
          </Stack>
        ) : (
          <Grid container spacing={3}>
            {_map(_slice(data, 0, 3), (item: any, index: any) => {
              return (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
                  <StyledBox>
                    {item?.title && item?.org_id !== 0 && (
                      <Typography
                        variant='h4'
                        fontWeight={500}
                        noWrap
                        mb={{ xs: 1.75, md: 2 }}
                      >
                        {item?.title}
                      </Typography>
                    )}
                    {item?.cname && item?.org_id !== 0 && (
                      <Typography
                        variant='caption'
                        color='var(--body-text-color)'
                        noWrap
                      >
                        <Typography
                          variant='caption1'
                          mr={1}
                          sx={{ verticalAlign: 'top' }}
                        >
                          <PersonOutlineOutlinedIcon
                            sx={{
                              fontSize: '1.25rem',
                              color: 'var(--body-text-color)',
                            }}
                          />
                        </Typography>
                        {item?.cname}
                      </Typography>
                    )}
                    {item?.ph_number && (
                      <Typography
                        variant='caption'
                        color='var(--body-text-color)'
                        noWrap
                      >
                        <Typography
                          variant='caption1'
                          mr={1}
                          sx={{ verticalAlign: 'top' }}
                        >
                          <LocalPhoneOutlinedIcon
                            sx={{
                              fontSize: '1.25rem',
                              color: 'var(--body-text-color)',
                            }}
                          />
                        </Typography>
                        {item?.ph_number}
                      </Typography>
                    )}
                    {item?.email && (
                      <Typography
                        variant='caption'
                        color='var(--link-color)'
                        noWrap
                        sx={{ cursor: 'pointer', width: 'fit-content' }}
                      >
                        <Typography
                          variant='caption1'
                          mr={1}
                          sx={{ verticalAlign: 'top' }}
                        >
                          <Email
                            sx={{
                              fontSize: '1.25rem',
                              color: 'var(--body-text-color)',
                            }}
                          />
                        </Typography>
                        <Box
                          component='a'
                          href={item.email ? `mailto:${item.email}` : ''}
                          // breakword for long email addresses
                          sx={{ textWrap: 'auto' }}
                        >
                          {item.email}
                        </Box>
                      </Typography>
                    )}
                    {item?.operation && item?.org_id !== 0 && (
                      <Typography
                        variant='caption'
                        color='var(--body-text-color)'
                        noWrap
                      >
                        <Typography
                          variant='caption1'
                          mr={1}
                          sx={{ verticalAlign: 'top' }}
                        >
                          <ClockIcon
                            sx={{
                              fontSize: '1.25rem',
                              color: 'var(--body-text-color)',
                            }}
                          />
                        </Typography>
                        {item?.operation}
                      </Typography>
                    )}
                    {item?.message && item?.org_id !== 0 && (
                      <ViewMore
                        description={item?.message}
                        maxChar={80}
                        weight={400}
                        title={item?.title}
                      />
                    )}
                  </StyledBox>
                </Grid>
              );
            })}
          </Grid>
        )}
      </Box>
    </CardStyled>
  );
};

export default Support;
