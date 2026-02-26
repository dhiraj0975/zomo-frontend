'use client';

import { useApiQueries } from '@/api';
import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useCallback, Fragment } from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import _find from 'lodash/find';
import UserContainer from '@/components/Container/userContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import EmotionalBlockLayout from '../(layouts)/block-layout/page';
import EmotionalTabLayout from '../(layouts)/tab-layout/page';
import EmotionalLeftLayout from '../(layouts)/left-layout/page';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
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

const renderSkeletons = () => (
  <Grid container columns={{ xs: 4, sm: 8, md: 12 }} spacing={2} mt={1}>
    {_map([1, 2, 3, 4, 5, 6], (index) => (
      <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
        <VideoSkeleton />
      </Grid>
    ))}
  </Grid>
);

const EmotionalWBDashboard = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const { user } = useAuth();
  const { t } = useTranslation();
  const router = useRouter();
  const [loading, setLoading] = useState(true); // Changed to true
  const [categories, setCategories] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const tabsParams = useSearchParams();
  let fetchCatId: any = tabsParams.get('CAT');
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [layoutType, setLayoutType] = useState<any>({});
  const [categoriesData, setCategoriesData] = useState<any>([]);
  const [notFound, setNotFound] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false); // New state

  const fetchCategories = useCallback(async () => {
    try {
      const { data: categoriesResponse } = await getListQuery(
        '/emotional-wellbeing/category/list',
        { org_id: user?.org_id }
      );

      if (categoriesResponse?.success === 1) {
        const categories = categoriesResponse?.data;
        const defaultData = _find(categories, { layout_type: 3 });
        if (categories?.length === 1 && categories[0]?.layout_type === 3) {
          setShouldRedirect(true);
          router.replace(
            `/emotional-well-being/journey-videos/?CAT=${defaultData?.id}`
          );
          return;
        }
        setCategories(
          categories.sort((a: any, b: any) => {
            if (a?.layout_type === 3 && b?.layout_type !== 3) return -1;
            if (a?.layout_type !== 3 && b?.layout_type === 3) return 1;
            return 0;
          })
        );
        setCategoriesData(categoriesResponse?.data);
        setLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setLoading(false);
    }
  }, [serverErrorToast, user?.org_id]);

  useEffect(() => {
    if (user?.org_id) {
      fetchCategories();
    }
  }, [user?.org_id]);

  const layoutMap: Record<number, string> = {
    0: 'block-layout',
    1: 'tab-layout',
    2: 'left-layout',
  };

  const handleClick = (category: any) => {
    if (!category) return;

    const { id, title, layout_type } = category;

    if (layout_type === 3)
      return router.push(`/emotional-well-being/journey-videos/?CAT=${id}`);

    const layoutType = layoutMap[layout_type];

    router.push(`/emotional-well-being/dashboard?CAT=${id}`);

    if (layoutType) {
      setLayoutType({
        catId: id,
        title,
        layout_type: layoutType,
      });
    }
  };

  useEffect(() => {
    const fetchCatId = tabsParams.get('CAT');
    if (!fetchCatId || loading || _isEmpty(categoriesData)) return;

    const category = _find(
      categoriesData,
      (item) => String(item?.id) === String(fetchCatId)
    );

    if (!category) {
      setNotFound(true);
      return;
    }

    setNotFound(false);

    const layoutType = layoutMap[category?.layout_type];
    if (layoutType) {
      setLayoutType({
        catId: category?.id,
        title: category?.title,
        layout_type: layoutType,
      });
    }
  }, [tabsParams, categoriesData, loading]);

  // Show loading while redirecting
  if (shouldRedirect || loading) {
    return (
      <UserContainer
        pageTitle='Emotional Well-Being'
        plugin='Emotionalwellbeing'
      >
        <CardStyled>{renderSkeletons()}</CardStyled>
      </UserContainer>
    );
  }

  return (
    <UserContainer
      pageTitle={'Emotional Well-Being'}
      plugin={'Emotionalwellbeing'}
    >
      {layoutType &&
      layoutType?.catId &&
      layoutType?.layout_type === 'block-layout' ? (
        <EmotionalBlockLayout
          carId={layoutType?.catId}
          title={layoutType?.title}
          handleBackClick={() => {
            setLayoutType({});
            router.push(`/emotional-well-being/dashboard`);
          }}
        />
      ) : layoutType &&
        layoutType?.catId &&
        layoutType?.layout_type === 'tab-layout' ? (
        <EmotionalTabLayout
          carId={layoutType?.catId}
          title={layoutType?.title}
          handleBackClick={() => {
            setLayoutType({});
            router.push(`/emotional-well-being/dashboard`);
          }}
        />
      ) : layoutType &&
        layoutType?.catId &&
        layoutType?.layout_type === 'left-layout' ? (
        <EmotionalLeftLayout
          carId={layoutType?.catId}
          title={layoutType?.title}
          handleBackClick={() => {
            setLayoutType({});
            router.push(`/emotional-well-being/dashboard`);
          }}
        />
      ) : notFound === true ? (
        <CardStyled
          ModelTitle={
            <Fragment>
              <IconButtonStyled
                onClick={() => {
                  setNotFound(false);
                  setLayoutType({});
                  router.push(`/emotional-well-being/dashboard`);
                }}
              >
                <BackSvg fillColor='var(--icon-opacity)' />
              </IconButtonStyled>{' '}
              {t(
                `Emotional Well-Being_${user?.org_id}`,
                matchedTitlesMap['Emotionalwellbeing'] || 'Emotional Well-Being'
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
            `Emotional Well-Being_${user?.org_id}`,
            matchedTitlesMap['Emotionalwellbeing'] || 'Emotional Well-Being'
          )}
          minHeight={'500px'}
          height='100%'
        >
          <Grid
            container
            spacing={2}
            marginTop={3}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            {_isEmpty(categories) ? (
              <Fragment>
                <Grid size={{ xs: 12, sm: 12, md: 12 }} textAlign='center'>
                  <NoDataFoundSvg line1='Categories Not' line2='Available' />
                </Grid>
              </Fragment>
            ) : (
              categories?.length > 0 &&
              !fetchCatId &&
              _map(categories, (category: any, index: any) => (
                <Grid
                  size={{ xs: 4, sm: 4, md: 3 }}
                  key={index}
                  onClick={() => handleClick(category)}
                >
                  <StyledBox>{category?.title}</StyledBox>
                </Grid>
              ))
            )}
          </Grid>
        </CardStyled>
      )}
    </UserContainer>
  );
};

export default EmotionalWBDashboard;
