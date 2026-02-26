'use client';

import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import Button from '@/components/Button';
import { useSearchParams } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_FIELD,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useApiQueries } from '@/api';
import _map from 'lodash/map';
import ViewMore from '@/components/ViewMore';
import Link from 'next/link';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { useTranslation } from '@/contexts/LangContext';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { dispatch } from '@/redux/store';
import { emotionVideoClickPost } from '@/redux/slices/commonSlice';
import styled from '@emotion/styled';
import FallbackImage from '@/components/FallBackImage';
import useLangTranslation from '@/contexts/useLangTranslation';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import _isEmpty from 'lodash/isEmpty';
import _max from 'lodash/max';

const StyledBox = styled(Box)`
  height: 100%;
  border-radius: 30px;
  background-color: var(--body-background-color);
  padding: 24px;
  min-width: 100%;
  position: relative;
`;

const EmotionalBlockLayout = ({ carId, title, handleBackClick }: any) => {
  const { getListQuery, addUpdateQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const tabsParams = useSearchParams();
  const catLayout = carId;
  const titleLayout: any = title;
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [catContent, setCatContent] = useState<any>(null);
  const { t } = useTranslation();

  const fetchCategoriesList = async () => {
    setLoading(true);
    try {
      const categoriesResponse = await getListQuery(
        'emotional-wellbeing/category/category-list',
        {
          org_id: user?.org_id,
          id: catLayout,
          layout_type: '0',
          user_id: user?.id,
        }
      );

      if (categoriesResponse?.data?.success === 1) {
        const categoriesList = categoriesResponse.data.data;
        setCatContent(categoriesList);
        setLoading(false);
      } else {
        setLoading(false);
        serverErrorToast(categoriesResponse?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchCategoriesList();
  }, []);

  const renderCardTitle = (item: any) => {
    return (
      <Stack>
        <Typography variant='body2' fontWeight={500}>
          {item?.title || EMPTY_FIELD}
        </Typography>
        <Typography variant={'caption'} mt={1}>
          {item?.time}
        </Typography>
      </Stack>
    );
  };
  return (
    <div>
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
          <Grid container spacing={3} mt={2}>
            {_map(new Array(4), (item, index) => (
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
        ) : catContent === null ? (
          <></> // wait silently until fetch finishes
        ) : _isEmpty(catContent) ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '500px',
              flexDirection: 'column',
            }}
          >
            <NoDataFoundSvg line1='Post Not' line2='Available' />
          </Box>
        ) : (
          <Grid container spacing={3} mt={2}>
            {_map(catContent, (item: any, index: number) => {
              return (
                <Grid size={{ xs: 12, sm: 6, md: 6 }} key={item?.id}>
                  <StyledBox>
                    {!isMobile && renderCardTitle(item)}
                    <Grid
                      container
                      spacing={{ xs: 1, sm: 2 }}
                      marginTop={{ xs: 0, sm: 1.5 }}
                    >
                      <Grid size={{ xs: 3, sm: 4, md: 4 }}>
                        <FallbackImage
                          src={item?.post_img}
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
                        <Grid size={{ xs: 9 }} className='flex-align-center'>
                          {renderCardTitle(item)}
                        </Grid>
                      )}
                      <Grid size={{ xs: 12, sm: 8, md: 8 }}>
                        {item?.short_desc ? (
                          <ViewMore
                            description={item?.short_desc}
                            title={item?.title}
                            maxChar={350}
                            fontsize={'1rem'}
                          />
                        ) : (
                          EMPTY_FIELD
                        )}
                      </Grid>
                      <Grid size={{ xs: 12, sm: 12, md: 12 }} textAlign='left'>
                        {item?.display_type !== 2 ||
                        item?.display_area === '' ? (
                          <Fragment>
                            {item?.display_type === 0 &&
                              item?.display_area !== '' && (
                                <Link href={item?.display_area} target='_blank'>
                                  <Button
                                    type={BUTTON_TYPE.SUBMIT}
                                    loading={loading}
                                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                                    text={
                                      item?.link_title
                                        ? item?.link_title
                                        : t('Quicklink')
                                    }
                                    width={'auto'}
                                    height={'auto'}
                                    whiteSpace='break-spaces'
                                    onClick={() => {
                                      dispatch(
                                        emotionVideoClickPost(addUpdateQuery, {
                                          post_id: item?.id,
                                          user_id: user?.id,
                                          status: 1,
                                        })
                                      );
                                    }}
                                  />
                                </Link>
                              )}
                          </Fragment>
                        ) : (
                          <Button
                            type={BUTTON_TYPE.BUTTON}
                            loading={loading}
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Quicklink'
                            width={'auto'}
                            onClick={() => {
                              dispatch(
                                emotionVideoClickPost(addUpdateQuery, {
                                  post_id: item?.id,
                                  user_id: user?.id,
                                  status: 1,
                                })
                              );
                              window.open(item?.display_area, '_blank');
                            }}
                            height={'auto'}
                            whiteSpace='break-spaces'
                          />
                        )}
                      </Grid>
                    </Grid>
                  </StyledBox>
                </Grid>
              );
            })}
          </Grid>
        )}
      </CardStyled>
    </div>
  );
};

export default EmotionalBlockLayout;
