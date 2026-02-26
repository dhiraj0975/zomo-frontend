'use client';

import CardStyled from '@/components/Card';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useState } from 'react';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import ViewMore from '@/components/ViewMore';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import UserContainer from '@/components/Container/userContainer';
import InfoIcon from '@mui/icons-material/Info';

const SupportPage = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Support'],
    sub_menu: {
      Support: ['Support'],
    },
  });
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const [loading, setLoading] = useState(false);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [supportList, setSupportList] = useState([]);
  const { t } = useTranslation();

  const fatchListData: any = async () => {
    try {
      setLoading(true);
      const response = await getListQuery('company/support/list', {
        user_id: user?.id,
        org_id: user?.org_id,
      });

      if (response?.data?.success === 1) {
        setSupportList(response?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    setLoading(true);
    const fetchData = async () => {
      await fatchListData();
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <UserContainer pageTitle={'Support'}>
      <CardStyled
        ModelTitle={t(
          `Support_${user?.org_id}`,
          matchedTitlesMap['Support'] || 'Support'
        )}
      >
        <Grid
          container
          spacing={{ lg: 3, md: 2, sm: 2, xs: 2 }}
          columns={{ xs: 4, sm: 8, md: 12 }}
        >
          {loading ? (
            _map([...Array(3)], (_, index) => (
              <Grid size={{ xs: 4 }} key={index}>
                <CardStyled
                  mb='0'
                  height='250px'
                  boxShadow='none'
                  backgroundColor='var(--module-card-back-color)'
                >
                  <Box padding={3}>
                    <Skeleton />
                  </Box>
                </CardStyled>
              </Grid>
            ))
          ) : supportList?.length === 0 ? (
            <Grid size={{ md: 12 }} textAlign='center'>
              <NoDataFoundSvg line1='No Data' line2='Available' />
            </Grid>
          ) : (
            <Fragment>
              <Grid
                size={{ xs: 12 }}
                gap={1}
                display={'flex'}
                alignItems={'center'}
              >
                <InfoIcon
                  sx={{
                    fontSize: '1.75rem',
                    fill: 'var(--theme-color)',
                    marginBottom: '4px',
                  }}
                />{' '}
                <Typography fontSize={'1.125rem'} color='var(--theme-color)'>
                  {t(
                    'SUPPORT_INFO_TEXT',
                    'Browse available support options to connect with the right help or assistance'
                  )}
                  .
                </Typography>
              </Grid>
              {_map(supportList, (data: any, index) => (
                <Grid size={{ xs: 4 }} key={index}>
                  <CardStyled
                    mb='0'
                    height='100%'
                    boxShadow='none'
                    backgroundColor='var(--module-card-back-color)'
                  >
                    {data?.title && data?.org_id !== 0 && (
                      <Grid container>
                        <Grid size={{ xs: 12 }}>
                          <Typography
                            variant='h4'
                            fontWeight='500'
                            sx={{
                              wordBreak: 'break-all',
                            }}
                          >
                            {data?.title}
                          </Typography>
                        </Grid>
                      </Grid>
                    )}

                    <Grid
                      container
                      flexDirection='column'
                      marginTop={2}
                      gap={0.8}
                    >
                      {_map(
                        [
                          data?.org_id !== 0 && {
                            label: t('Primary Contact Person'),
                            value: data?.cname,
                          },
                          {
                            label:
                              data?.org_id === 0
                                ? t('Contact')
                                : t('Phone Number'),
                            value: data?.ph_number,
                          },
                          {
                            label: t('Email'),
                            value: data?.email,
                          },
                          data?.org_id !== 0 && {
                            label: t('Hours of operation'),
                            value: data?.operation,
                          },
                        ],
                        ({ label, value }: any, index) => {
                          return (
                            value && (
                              <Box
                                display='inline-flex'
                                gap={0.5}
                                key={index}
                                onClick={() => {
                                  if (label === t('Email'))
                                    window.location.href = `mailto:${data?.email}`;
                                  else if (label === t('Phone Number'))
                                    window.location.href = `tel:${data?.ph_number}`;
                                }}
                                sx={
                                  label === t('Email') ||
                                  label === t('Phone Number')
                                    ? {
                                        cursor: 'pointer',
                                        width: 'fit-content',
                                      }
                                    : {}
                                }
                              >
                                <Box minWidth={'fit-content'}>
                                  <Typography
                                    fontWeight='500'
                                    variant='caption'
                                  >
                                    {label} :
                                  </Typography>
                                </Box>
                                <Typography
                                  fontWeight='400'
                                  variant='caption'
                                  sx={{
                                    wordBreak: 'break-all',
                                  }}
                                  color={
                                    label === t('Email') ||
                                    label === t('Phone Number')
                                      ? 'var(--link-color)'
                                      : ''
                                  }
                                >
                                  {value}
                                </Typography>
                              </Box>
                            )
                          );
                        }
                      )}

                      {data?.message && (
                        <ViewMore
                          description={data?.message}
                          maxChar={250}
                          weight={400}
                          title={data?.title}
                          withLins={true}
                        />
                      )}
                    </Grid>
                  </CardStyled>
                </Grid>
              ))}
            </Fragment>
          )}
        </Grid>
      </CardStyled>
    </UserContainer>
  );
};

export default SupportPage;
