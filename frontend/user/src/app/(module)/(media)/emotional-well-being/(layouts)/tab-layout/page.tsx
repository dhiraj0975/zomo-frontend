'use client';

import { useApiQueries } from '@/api';
import CardStyled from '@/components/Card';
import Tabs from '@/components/Tabs';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/Button';
import { Fragment, useEffect, useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import { BackSvg, PlaySvg } from '@/images/module';
import styled from '@emotion/styled';
import ViewMore from '@/components/ViewMore';
import ReactPlayer from 'react-player';
import ModalStyled from '@/components/Modal';
import Link from 'next/link';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import FallbackImage from '@/components/FallBackImage';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

import { useTranslation } from '@/contexts/LangContext';
import { dispatch } from '@/redux/store';
import { emotionVideoClickPost } from '@/redux/slices/commonSlice';
import useLangTranslation from '@/contexts/useLangTranslation';
import IconButtonStyled from '@/components/IconButton';

const StyledBox = styled(Box)`
  height: 100%;
  border-radius: 30px;
  background-color: var(--body-background-color);
  padding: 24px;
  min-width: 100%;
  position: relative;
`;

const EmotionalTabLayout = ({ carId, title, handleBackClick }: any) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tabContent, setTabContent] = useState<any>(null);
  const { user } = useAuth();
  const tabsParams = useSearchParams();
  const catLayout = carId;
  const titleLayout: any = title;
  const [open, setOpen] = useState(false);
  const [poupData, setOpupData] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const { t } = useTranslation();

  const fetchCategoriesTabs = async () => {
    try {
      setLoading(true);
      const categoriesResponse = await getListQuery(
        'emotional-wellbeing/category/category-list',
        {
          org_id: user?.org_id,
          id: catLayout,
          layout_type: '1',
          user_id: user?.id,
        }
      );

      if (categoriesResponse?.data?.success === 1) {
        const categoriesList = categoriesResponse.data.data;
        const tabList = _map(categoriesList, (item: any, index) => ({
          label: item?.title,
          icon: undefined,
          value: index,
          submenu: item?.submenu,
        }));

        setTabContent(tabList);
        setLoading(false);
      } else {
        serverErrorToast(categoriesResponse?.data?.message);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };
  const tabData = tabContent?.[activeTab]?.submenu?.[0]?.post || [];

  useEffect(() => {
    setLoading(true);
    fetchCategoriesTabs();
  }, []);

  const handleTabChange = (value: any) => {
    setActiveTab(value);
    router.push(`/emotional-well-being/dashboard?CAT=${catLayout}`);
  };
  const Videopoup = (item: any) => {
    setOpen(true);
    setOpupData(item);
  };
  const onClose = () => {
    setOpen(false);
  };

  const renderCardTitle = (item: any) => {
    return (
      <Stack>
        <Typography variant='body2' fontWeight={500}>
          {item?.title}
        </Typography>
        <Typography variant='caption' marginTop={1}>
          {item?.time || `0 ${t('min')}`}
        </Typography>
      </Stack>
    );
  };

  return (
    <div>
      <ModalStyled
        open={open}
        onClose={onClose}
        width={750}
        title={poupData?.title}
        closeButton={true}
      >
        <Box>
          <ReactPlayer
            src={poupData?.display_area}
            controls={true}
            loop={true}
            width='100%'
            height={360}
            onClickPreview={() => {
              dispatch(
                emotionVideoClickPost(addUpdateQuery, {
                  post_id: poupData?.id,
                  user_id: user?.id,
                  status: 1,
                })
              );
            }}
            light={
              <FallbackImage
                src={
                  poupData?.post_img !== ''
                    ? poupData?.post_img
                    : `https://zomo-dev-frontend.s3.amazonaws.com/emotionalwellbeing/NotFound.png`
                }
                alt='Video'
                width={570}
                height={360}
                sx={{
                  borderRadius: '27px',
                  cursor: 'pointer',
                  minWidth: '100%',
                  minHeight: '360px',
                }}
              />
            }
          />
        </Box>
      </ModalStyled>

      <CardStyled
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              <IconButtonStyled
                onClick={() => {
                  handleBackClick();
                }}
              >
                <BackSvg fillColor='var(--icon-opacity)' />
              </IconButtonStyled>{' '}
              {t(
                `Emotional Well-Being_${user?.org_id}`,
                matchedTitlesMap['Emotional Well-Being'] ||
                  'Emotional Well-Being'
              )}{' '}
              - {t(titleLayout)}
            </Grid>
          </Grid>
        }
        minHeight='600px'
      >
        {loading ? (
          <Grid container spacing={3} mt={3}>
            <Grid size={{ md: 12 }}>
              <Stack direction='row' spacing={2}>
                {_map(new Array(6), (item, index) => (
                  <Skeleton
                    key={index}
                    variant='rectangular'
                    width='120px'
                    height={40}
                    sx={{ borderRadius: '8px' }}
                  />
                ))}
              </Stack>
            </Grid>
            {_map(new Array(6), (item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
                <Skeleton
                  variant='rectangular'
                  width='100%'
                  height={240}
                  sx={{ borderRadius: '30px' }}
                />
              </Grid>
            ))}
          </Grid>
        ) : tabContent === null ? (
          <></>
        ) : (
          <Fragment>
            <Box>
              <Tabs
                list={tabContent}
                activeTab={activeTab}
                alignItems='flex-start'
                Justifycontent='center'
                orientation='horizontal'
                handleTabChange={handleTabChange}
                borderBottom='3px solid var(--primary-button-background-color)'
                fullBorderBottom='1px solid #959CA9'
              />
            </Box>
            <Grid container spacing={3} alignItems='flex-start'>
              {tabData && tabData?.length > 0 ? (
                _map(tabData, (item: any, index: any) => {
                  return (
                    <Grid size={{ xs: 12, sm: 6, md: 6 }} key={item?.id}>
                      <StyledBox>
                        {!isMobile && renderCardTitle(item)}
                        <Grid
                          container
                          spacing={{ xs: 1, sm: 2 }}
                          marginTop={{ xs: 0, sm: 1.5 }}
                        >
                          <Grid size={{ xs: 4 }}>
                            <FallbackImage
                              src={
                                item?.post_img !== ''
                                  ? item?.post_img
                                  : `/images/zomo-health.png`
                              }
                              alt='Picture of the author'
                              width={120}
                              height={120}
                              className='image-width-100-height-auto image-border-radius-16'
                              sx={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                maxHeight: '180px',
                                minHeight: '180px',
                              }}
                            />
                          </Grid>
                          {isMobile && (
                            <Grid size={{ xs: 8 }}>
                              {renderCardTitle(item)}
                            </Grid>
                          )}
                          <Grid size={{ xs: 12, sm: 8 }}>
                            <ViewMore
                              description={item?.short_desc}
                              title={item?.title}
                              maxChar={350}
                              fontsize={'1rem'}
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 12, md: 12 }}
                            textAlign='left'
                          >
                            {item?.display_type !== 2 ||
                            item?.display_area === '' ? (
                              item?.display_type === 0 &&
                              item?.display_area != '' &&
                              item?.display_area != null ? (
                                <Link href={item?.display_area} target='_blank'>
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    loading={loading}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={
                                      item?.link_title
                                        ? item?.link_title
                                        : 'Quicklink'
                                    }
                                    width={80}
                                  />
                                </Link>
                              ) : item?.display_area == '' ||
                                item?.display_area == null ? (
                                ''
                              ) : (
                                <Box
                                  onClick={() => Videopoup(item)}
                                  sx={{ cursor: 'pointer' }}
                                >
                                  <PlaySvg />
                                </Box>
                              )
                            ) : (
                              <Box>
                                <Button
                                  type={BUTTON_TYPE.BUTTON}
                                  loading={loading}
                                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                  text={
                                    item?.link_title
                                      ? item?.link_title
                                      : 'Downlaod'
                                  }
                                  onClick={() => {
                                    item?.display_area;
                                  }}
                                  width={80}
                                  target='_blank'
                                  whiteSpace='break-spaces'
                                />
                              </Box>
                            )}
                          </Grid>
                        </Grid>
                      </StyledBox>
                    </Grid>
                  );
                })
              ) : (
                <Grid size={{ md: 12 }} spacing={2} textAlign='center'>
                  <NoDataFoundSvg line1='Post Not' line2='Available' />
                </Grid>
              )}
            </Grid>
          </Fragment>
        )}
      </CardStyled>
    </div>
  );
};

export default EmotionalTabLayout;
