'use Client';
import React, { Fragment } from 'react';
import moment from 'moment';
import { useTranslation } from '@/contexts/LangContext';
import { IconApp, IconApple } from '@/images/header';
import { RootState, useSelector } from '@/redux/store';
import FallBackImg from '../FallBackImage/FallBackImg';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { SCREEN_SOLUTION } from '@common/constants/defaults';
import useMediaQuery from '@mui/material/useMediaQuery';
import Divider from '@mui/material/Divider';
import Link from 'next/link';
import Container from '../Container';
import styled from '@emotion/styled';

const StyledButton = styled(Button)`
  border: 1px solid var(--body-text-color);
  border-radius: 7px;
  text-transform: none;
  width: 100%;
  margin-bottom: 0;
  height: 100%;
`;
const Footer = () => {
  const { t } = useTranslation();
  const isMobile = useMediaQuery((theme) => theme?.breakpoints?.down('md'));
  const { theme } = useSelector((state: RootState) => state.commonSlice);
  const systemTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const renderPartnersIcons = () => {
    return (
      <Stack
        direction={'row'}
        justifyContent={{ xs: 'center', md: 'center' }}
        alignItems={'center'}
        gap={1.75}
        width={{ xs: '100%', md: 'auto' }}
      >
        <FallBackImg
          src='/images/aicpa_soc.png'
          alt='AICPA SOC'
          width={55}
          height={55}
        />
        <FallBackImg
          src={
            theme === 'light'
              ? '/images/hipaa_compliant.png'
              : '/images/hipaa_compliant_dark.png'
          }
          alt='HIPAA Compliant'
          width={101}
          height={31}
        />
      </Stack>
    );
  };

  return (
    <Fragment>
      <Container
        component='footer'
        sx={{
          my: '24px',
        }}
      >
        <Fragment>
          <Stack
            alignItems='center'
            justifyContent='space-between'
            direction={{ xs: 'column', md: 'row' }}
            gap={{ xs: 1.75, md: 0 }}
            width='100%'
          >
            <Stack
              direction={'row'}
              justifyContent='center'
              alignItems={'center'}
              gap={1.75}
            >
              <Link href='https://zomohealth.com/' target='_blank'>
                <Stack
                  direction='row'
                  justifyContent='center'
                  alignItems='center'
                  gap={1}
                >
                  <Typography
                    fontSize='1rem'
                    fontWeight={600}
                    color='var(--body-text-color)'
                  >
                    {t('Powered By')}{' '}
                  </Typography>
                  <FallBackImg
                    src={
                      theme === 'light'
                        ? '/images/zomo-health-logo-dark.png'
                        : '/images/zomo-health-logo.png'
                    }
                    sx={{
                      width: '11.25rem',
                      height: 'auto',
                      maxHeight: '40px',
                    }}
                    height={40}
                    width={200}
                    alt='ZomoHealth'
                  />
                </Stack>
              </Link>
            </Stack>

            {!isMobile && (
              <Typography
                fontSize='1rem'
                fontWeight={400}
                color='var(--body-text-color)'
                textAlign={{ xs: 'center' }}
              >
                ©{moment().format('YYYY')} {t('All Rights Reserved.')}
              </Typography>
            )}
            <Stack
              direction='row'
              justifyContent='space-between'
              width={{ xs: '100%', md: 'auto' }}
              alignItems='center'
              gap={1.75}
            >
              {renderPartnersIcons()}
            </Stack>
          </Stack>
          {isMobile && (
            <Fragment>
              <Divider
                sx={{
                  borderWidth: '1px',
                  width: '100%',
                  margin: '24px 0',
                }}
              />
              <Typography
                fontSize='1rem'
                fontWeight={400}
                color='var(--module-card-light-text-color)'
                textAlign='center'
              >
                ©{moment().format('YYYY')} {t('All Rights Reserved.')}
              </Typography>
            </Fragment>
          )}
          <Box
            sx={{
              display: 'none',
            }}
          >
            moment time zome
            <br />
            {moment().format('MMMM Do YYYY, H:mm:ss').toString()}
            <br />
            NEW:
            {new Date().toLocaleString('en-US', { timeZone: systemTimeZone })}
            <br />
            24HR:
            {new Date().toLocaleString('en-US', {
              timeZone: systemTimeZone,
              hour12: false,
            })}
            <br />
            Time Zone: {systemTimeZone}
          </Box>
        </Fragment>
      </Container>
    </Fragment>
  );
};

export default Footer;
