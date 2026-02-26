'use client';

import { useApiQueries } from '@/api';
import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState, useCallback, Fragment } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import _map from 'lodash/map';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import _forEach from 'lodash/forEach';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import UserContainer from '@/components/Container/userContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import { dispatch, RootState, useSelector } from '@/redux/store';
import EmotionalBlockLayout from '../(layouts)/block-layout/page';
import EmotionalTabLayout from '../(layouts)/tab-layout/page';
import EmotionalLeftLayout from '../(layouts)/left-layout/page';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { setCategoryCounts } from '@/redux/slices/pluginSlice';
import { setcategoryData } from '@/utils/localStorage';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';

const ripple = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
`;

const StyledBox = styled(Box)`
  height: 100%;
  position: relative;
  overflow: hidden;
  border: 1px solid var(--placeholder-text-color);
  background: var(--module-card-back-color);
  border-radius: 8px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  min-height: 228px;
  width: 100%;
  font-size: 2rem;
  padding: 20px;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    cursor: pointer;
    background: linear-gradient(
      186deg,
      var(--primary-button-background-color) 52%,
      var(--primary-button-back-opacity) 200%
    );
    box-shadow: 11px 11px 10px -2px var(--skeletan-color);
    color: var(--body-background-color);
  }

  &:active::after {
    content: '';
    position: absolute;
    width: 100px;
    height: 100px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 50%;
    transform: scale(0);
    animation: ${ripple} 0.2s linear;
    pointer-events: none;
  }
`;

const FitnesssDashboard = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Media'],
    sub_menu: {
      Media: ['Media', 'Fitnessvideos'],
    },
  });
  const { t } = useTranslation();
  const { user, companySettings } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const { matchedTitlesMap } = NavbarMenuFilter();
  const tabsParams = useSearchParams();
  let fetchCatId: any = tabsParams.get('CAT');
  const [notFound, setNotFound] = useState(false);
  const serverErrorToast = useServerToast();
  const [categoriesData, setCategoriesData] = useState<any>([]);
  const [fitnessHideshow, setfitnessHideshow] = useState<any>('0');
  const [hasCheckedSubmenu, setHasCheckedSubmenu] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const { pluginData: activePlugins, sideMenuData } = useSelector(
    (state: RootState) => state.UserPlugin
  );
  const [layouttype, setLayouttype] = useState<any>({});

  const findSubmenuDetails = () => {
    if (_isEmpty(sideMenuData)) {
      if (
        _includes(activePlugins, 'Media') &&
        companySettings?.video_action === 1
      ) {
        setfitnessHideshow('1');
      }
      setHasCheckedSubmenu(true);
      return;
    }

    let dataManagerList: Record<string, any> = {};

    try {
      dataManagerList =
        typeof sideMenuData === 'string'
          ? JSON.parse(sideMenuData)
          : sideMenuData;
    } catch (error) {
      return setHasCheckedSubmenu(true);
    }

    const mediaMenuItem = _find(
      dataManagerList,
      (item: any) => item?.Mainmenuname === 'Media'
    );

    if (!mediaMenuItem) return;

    // Find Fitness Videos submenu
    const fitnessVideosSubMenu = _find(
      mediaMenuItem?.Submenus,
      (item: any) => item?.Submenuname === 'Fitness Videos'
    );

    if (fitnessVideosSubMenu && companySettings?.video_action === 1) {
      setfitnessHideshow(fitnessVideosSubMenu?.Submenuhideshow);
    }
    setHasCheckedSubmenu(true);
  };

  useEffect(() => {
    findSubmenuDetails();
  }, []);
  const fetchCategories = useCallback(async () => {
    try {
      const { data: categoriesResponse } = await getListQuery(
        '/media/category/list',
        { org_id: user?.org_id, user_id: user?.id }
      );

      if (categoriesResponse?.success === 1) {
        const categories = categoriesResponse?.data;
        if (categories.length === 0 && fitnessHideshow === '1') {
          setShouldRedirect(true);
          router.push(`/fitness-videos/fitness-journey-videos/`);
          return;
        }
        setCategories(categories);
        const categoriesData = _map(categories, (item: any) => ({
          title: item?.title,
          id: item?.id,
          layout_type: item?.layout_type,
        }));
        setCategoriesData(categoriesData);
        const categorydataLength = categoriesResponse?.length || 0;
        dispatch(
          setCategoryCounts({
            key: 'media',
            value: categorydataLength,
          })
        );
        setcategoryData('media', categoriesResponse?.length || 0);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  }, [fitnessHideshow, user?.org_id, user?.id]);

  useEffect(() => {
    if (hasCheckedSubmenu) {
      fetchCategories();
    }
  }, [hasCheckedSubmenu]);

  const handleClick = (id: any) => {
    id?.layout_type === 0
      ? (router.replace(`/fitness-videos/dashboard?CAT=${id?.id}`),
        setLayouttype({
          catId: id?.id,
          title: id?.title,
          layout_type: 'block-layout',
        }))
      : id?.layout_type === 1
      ? (router.replace(`/fitness-videos/dashboard?CAT=${id?.id}`),
        setLayouttype({
          catId: id?.id,
          title: id?.title,
          layout_type: 'tab-layout',
        }))
      : (router.replace(`/fitness-videos/dashboard?CAT=${id?.id}`),
        id?.layout_type === 2 &&
          setLayouttype({
            catId: id?.id,
            title: id?.title,
            layout_type: 'left-layout',
          }));
  };

  useEffect(() => {
    const fetchCatId = tabsParams.get('CAT');
    if (!fetchCatId || loading || _isEmpty(categoriesData)) return;

    const fatchedData = _find(
      categoriesData,
      (item) => String(item?.id) === String(fetchCatId)
    );

    if (!fatchedData) {
      setNotFound(true);
      return;
    }

    setNotFound(false);

    if (fatchedData?.layout_type === 0) {
      setLayouttype({
        catId: fatchedData?.id,
        title: fatchedData?.title,
        layout_type: 'block-layout',
      });
    } else if (fatchedData?.layout_type === 1) {
      setLayouttype({
        catId: fatchedData?.id,
        title: fatchedData?.title,
        layout_type: 'tab-layout',
      });
    } else if (fatchedData?.layout_type === 2) {
      setLayouttype({
        catId: fatchedData?.id,
        title: fatchedData?.title,
        layout_type: 'left-layout',
      });
    }
  }, [tabsParams, categoriesData, loading]);
  if (shouldRedirect || loading) {
    return (
      <UserContainer
        pageTitle='Emotional Well-Being'
        plugin='Emotionalwellbeing'
      >
        {' '}
        <CardStyled>
          <Grid container spacing={3} mt={1}>
            {_map([1, 2, 3, 4, 5, 6], (_, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }} key={index}>
                <VideoSkeleton />
              </Grid>
            ))}
          </Grid>
        </CardStyled>
      </UserContainer>
    );
  }

  return (
    <UserContainer pageTitle={'Fitness Videos'} plugin={'Media'}>
      {layouttype &&
      layouttype?.catId &&
      layouttype?.layout_type === 'block-layout' ? (
        <EmotionalBlockLayout
          carId={layouttype?.catId}
          title={layouttype?.title}
          handleBackClick={() => {
            setLayouttype({});
            router.push(`/fitness-videos/dashboard`);
          }}
        />
      ) : layouttype &&
        layouttype?.catId &&
        layouttype?.layout_type === 'tab-layout' ? (
        <EmotionalTabLayout
          carId={layouttype?.catId}
          title={layouttype?.title}
          handleBackClick={() => {
            setLayouttype({});
            router.push(`/fitness-videos/dashboard`);
          }}
        />
      ) : layouttype &&
        layouttype?.catId &&
        layouttype?.layout_type === 'left-layout' ? (
        <EmotionalLeftLayout
          carId={layouttype?.catId}
          title={layouttype?.title}
          handleBackClick={() => {
            setLayouttype({});
            router.push(`/fitness-videos/dashboard`);
          }}
        />
      ) : notFound === true ? (
        <CardStyled
          ModelTitle={
            <Fragment>
              <IconButtonStyled
                onClick={() => {
                  setLayouttype({});
                  setNotFound(false);
                  router.push(`/fitness-videos/dashboard`);
                }}
              >
                <BackSvg fillColor='var(--icon-opacity)' />
              </IconButtonStyled>{' '}
              {t(
                `Fitness Videos_${user?.org_id}`,
                matchedTitlesMap['Media'] || 'Fitness Videos'
              )}
            </Fragment>
          }
          minHeight={'500px'}
          height='100%'
        >
          <Grid size={{ xs: 12, sm: 12, md: 12 }} textAlign='center'>
            <NoDataFoundSvg line1='Categories Not' line2='Available' />
          </Grid>
        </CardStyled>
      ) : (
        <CardStyled
          ModelTitle={t(
            `Media_${user?.org_id}`,
            matchedTitlesMap['Media'] || 'Media'
          )}
          minHeight={'500px'}
        >
          {loading ? (
            <Grid container spacing={3} mt={1}>
              {_map([1, 2, 3, 4, 5, 6], (_, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }} key={index}>
                  <VideoSkeleton />
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid
              container
              spacing={2}
              marginTop={1}
              columns={{ xs: 4, sm: 4, md: 12 }}
            >
              {_isEmpty(categories) && fitnessHideshow === '0' ? (
                <Fragment>
                  <Grid size={{ xs: 12, sm: 12, md: 12 }} textAlign='center'>
                    <NoDataFoundSvg
                      line1='No Fitness Videos'
                      line2='Available'
                    />
                  </Grid>
                </Fragment>
              ) : (
                categories?.length > 0 && (
                  <Fragment>
                    {fitnessHideshow === '1' && !fetchCatId && (
                      <Grid
                        size={{ xs: 4, sm: 4, md: 3 }}
                        onClick={() =>
                          router.push(`/fitness-videos/fitness-journey-videos/`)
                        }
                      >
                        <StyledBox>
                          {t(
                            `Fitness Videos_${user?.org_id}`,
                            matchedTitlesMap['Media'] || 'Fitness Videos'
                          )}
                        </StyledBox>
                      </Grid>
                    )}
                    {!fetchCatId &&
                      _map(categories, (category: any, index) => (
                        <Grid
                          size={{ xs: 4, sm: 4, md: 3 }}
                          key={index}
                          onClick={() => handleClick(category)}
                        >
                          {loading ? (
                            <Skeleton
                              variant='rounded'
                              width={'100%'}
                              height={228}
                            />
                          ) : (
                            <StyledBox>{category?.title}</StyledBox>
                          )}
                        </Grid>
                      ))}
                  </Fragment>
                )
              )}
            </Grid>
          )}
        </CardStyled>
      )}
    </UserContainer>
  );
};

export default FitnesssDashboard;
