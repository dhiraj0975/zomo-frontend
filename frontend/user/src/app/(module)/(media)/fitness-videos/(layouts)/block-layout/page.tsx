'use client';

import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import Button from '@/components/Button';
import { useRouter, useSearchParams } from 'next/navigation';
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
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useTranslation } from '@/contexts/LangContext';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { dispatch } from '@/redux/store';
import { fitnessClickPost } from '@/redux/slices/commonSlice';
import styled from '@emotion/styled';
import FallbackImage from '@/components/FallBackImage';
import useLangTranslation from '@/contexts/useLangTranslation';
import _find from 'lodash/find';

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
    menu: ['Media'],
    sub_menu: {
      Media: ['Media', 'Fitnessvideos'],
    },
  });
  const router = useRouter();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const tabsParams = useSearchParams();
  const catLayout = carId;
  const titleLayout: any = title;
  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [blockContent, setBlockContent] = useState<any>([]);
  const [catContent, setCatContent] = useState<any>([]);
  const { t } = useTranslation();

  const fetchCategoriesList = async () => {
    try {
      setLoading(true);
      const categoriesResponse = await getListQuery(
        'media/category/category-list',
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
        setBlockContent(categoriesList);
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
    if (carId) {
      fetchCategoriesList();
    }
  }, [carId]);

  const renderCardTitle = (item: any) => {
    return (
      <>
        <Typography variant='body2' fontWeight={500}>
          {item?.title}
        </Typography>
        <Typography variant={'caption'} mt={1}>
          {item?.time}
        </Typography>
      </>
    );
  };

  return (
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
            {t(`Media_${user?.org_id}`, matchedTitlesMap['Media'] || 'Media')} -{' '}
            {t(titleLayout)}
          </Grid>
        </Grid>
      }
      minHeight='600px'
    >
      {loading ? (
        <Grid container spacing={3} mt={{ xs: 2, md: 3 }}>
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
      ) : catContent.length != 0 ? (
        <Grid container spacing={2} mt={{ xs: 2, md: 3 }}>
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
                          maxChar={350}
                          fontsize={'1rem'}
                          title={item?.title}
                        />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 12 }} textAlign='left'>
                      {item?.display_type !== 2 ||
                      (item?.display_area === '' &&
                        item?.display_area === null) ? (
                        <Fragment>
                          {item?.display_type === 0 &&
                            item?.display_area !== '' && (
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
                                href={item?.display_area || '#'}
                                target='_blank' // open in new tab
                                height={'auto'}
                                whiteSpace='break-spaces'
                              />
                            )}
                        </Fragment>
                      ) : (
                        <Button
                          type={BUTTON_TYPE.BUTTON}
                          loading={loading}
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text={
                            item?.display_type === 2 ? 'Download' : 'Quicklink'
                          }
                          width={'auto'}
                          onClick={() => {
                            window.open(item?.display_area, '_blank');
                            dispatch(
                              fitnessClickPost(addUpdateQuery, {
                                activity_id: 4887,
                                v_id: item?.id,
                              })
                            );
                          }}
                          whiteSpace='break-spaces'
                          height={'auto'}
                        />
                      )}
                    </Grid>
                  </Grid>
                </StyledBox>
              </Grid>
            );
          })}
        </Grid>
      ) : (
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
      )}
    </CardStyled>
  );
};

export default EmotionalBlockLayout;
