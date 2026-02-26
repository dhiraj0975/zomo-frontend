'use client';

import React, {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import { Form } from '@/styles/common';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import _map from 'lodash/map';
import CardStyled from '@/components/Card';
import SliderComponent from '@/components/Slider';
import ControlledAccordions from '@/components/Accordion';
import ActionButton from '@/components/Table/actionButton';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import SearchInput from '@/components/Input/searchInput';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import _throttle from 'lodash/throttle';
import { useRouter, useSearchParams } from 'next/navigation';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';
import UserContainer from '@/components/Container/userContainer';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _includes from 'lodash/includes';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import VideoCard from '../../component/VideoCard';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useTranslation } from '@/contexts/LangContext';
import CheckboxesTags from '@/components/SelectBox/CheckboxesTags';
import _join from 'lodash/join';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import _isEmpty from 'lodash/isEmpty';
import { Close } from '@mui/icons-material';
import TaskAdvanceFilter from '@/components/TaskAdvanceFilter';
import SortIcon from '@mui/icons-material/Sort';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import EmotioFilterComponent, {
  SortMenuContent,
} from './components/EmotioFilterComponent';

const SortList = [
  { id: '1', title: 'Default' },
  { id: '5', title: 'Favorites' },
  { id: '2', title: 'Time' },
  { id: '3', title: 'A to Z' },
  { id: '4', title: 'Z to A' },
];

const EmotionalWllBeingModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const { t } = useTranslation();
  const tabsParams = useSearchParams();
  const router: any = useRouter();
  const catLayout = tabsParams.get('CAT');
  const Title = tabsParams.get('title');
  const category = tabsParams.get('categories');
  const rawSortBy = tabsParams.get('sort_by');
  const sort_by = rawSortBy === 'null' || rawSortBy === '' ? null : rawSortBy;

  const serverErrorToast = useServerToast();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [expanded, setExpanded] = useState<string | true>(true);
  const [loading, setLoading] = useState(false);
  const [paginationLoading, setPaginationLoading] = useState(false);
  const [videosList, setVideosList] = useState<any[]>([]);
  const [scrollPage, setScrollPage] = useState<number>(1);
  const [sorting, setSorting] = useState<any>(sort_by || 1);
  const successToast = useErrorToast('success');
  const [categoDuration, setCategoDuration] = useState<any>();
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [categories, setCategories] = useState<any>(category);
  const [bookmarkedItems, setBookmarkedItems] = useState<any>({});
  const [paginationData, setPaginationData] = useState<any>();
  const [favLoading, setFavLoading] = useState<any>({});
  const [filterExpanded, setFilterExpanded] = useState(false);
  const [iconChange, setIconChange] = useState(true);
  const [categoriesList, setCategoriesList] = useState<any>({
    id: '1',
    title: 'Categories',
    checks: [],
  });
  const [categoryListLength, setCategoryListLength] = useState<any>(0);
  const topScrollRef = useRef<HTMLDivElement | null>(null);
  const [listLoading, setListLoading] = useState(false);
  const [filterBtnLoading, setFilterBtnLoading] = useState(false);

  useEffect(() => {
    const element = topScrollRef.current;
    if (element) {
      const topOffset =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: topOffset - 500,
        behavior: 'instant',
      });
    }
  }, [categoDuration]);

  useEffect(() => {
    const sort_byName = _find(SortList, (list: any) => list?.id === sort_by);
    formik?.setFieldValue('sort_by', sort_byName || EMPTY_STRING);
  }, [category, sort_by]);

  useEffect(() => {
    const getCategoryList = _map(_split(category, ','), String);
    _map(categoriesList?.checks, (item) => {
      if (_includes(getCategoryList, item?.key)) {
        item.isCheck = 1;
      }
      return item;
    });
  }, [categoriesList]);

  useEffect(() => {
    formik?.setFieldValue('duration', [
      categoDuration?.durationMin || NULL,
      categoDuration?.durationMax || NULL,
    ]);
  }, [categoDuration?.durationMin, categoDuration?.durationMax]);

  const checkCategoryListing = async () => {
    setListLoading(true);
    try {
      const response = await getListQuery('emotional-wellbeing/category/list', {
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        const CategoryListLength = response?.data?.data;
        setCategoryListLength(CategoryListLength);
        setListLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (user?.org_id) {
      checkCategoryListing();
    }
  }, [catLayout]);

  const fetchCategories = async () => {
    try {
      const { data: categoriesResponse } = await getListQuery(
        'emotional-wellbeing/post/list',
        {
          org_id: user?.org_id,
          cat_id: catLayout,
        }
      );

      if (categoriesResponse?.success === 1) {
        const categoriesData = _map(categoriesResponse?.data, (o: any) => ({
          key: o?.maincollection,
          name: o?.maincollectionT ? o?.maincollectionT : o?.maincollection,
          isCheck: 0,
        }));
        setCategoriesList((prev: any) => ({
          ...prev,
          checks: categoriesData,
        }));
        setCategoDuration(categoriesResponse?.duration);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  const setDefaultValue = useCallback(
    async (
      isScroll = false,
      search: any = '',
      durationMax: any = NULL,
      durationMin: any = NULL,
      categories = category || NULL,
      sort_by = sorting || 1,
      page = scrollPage
    ) => {
      if (!isScroll) {
        setLoading(true);
        setFilterBtnLoading(true);
      }
      setPaginationLoading(true);
      try {
        const { data: paginameResponse } = await getListQuery(
          'emotional-wellbeing/post/paginate',
          {
            org_id: user?.org_id,
            user_id: user?.id,
            cat_id: catLayout,
            limit: LIMIT,
            page,
            search_str: search,
            duration_max: durationMax,
            categories,
            duration_min: durationMin,
            sort_by: sort_by || 1,
          }
        );
        if (paginameResponse?.success === 1) {
          setLoading(false);
          setFilterBtnLoading(false);
          setPaginationLoading(false);
          const videosData = paginameResponse.data;
          setVideosList((prev) =>
            isScroll ? [...prev, ...videosData?.list] : videosData?.list
          );
          setPaginationData(paginameResponse?.data);
        }
      } catch (error) {
        setPaginationLoading(false);
        serverErrorToast(error);
      } finally {
        setPaginationLoading(false);
        setLoading(false);
        setFilterBtnLoading(false);
        if (isScroll) {
          setPaginationLoading(false);
        }
      }
      setPaginationLoading(false);
    },
    [scrollPage, user]
  );

  const formik = useFormik({
    initialValues: {
      sort_by: SortList[0],
      duration_min: NULL,
      duration_max: NULL,
      duration: [
        categoDuration?.durationMin || NULL,
        categoDuration?.durationMax || NULL,
      ],
      categories: category || NULL,
      search: '',
      searchStr: '',
    },
    // validationSchema,
    onSubmit: async (values: any) => {
      try {
        if (!values) throw new Error('Form values are undefined or null.');

        // const checkcategories = _join(
        //   _map(
        //     _filter(values?.categories, { isCheck: isMobile ? 1 : 0 }),
        //     'key'
        //   ),
        //   ','
        // );
        const checkcategories = _join(
          _map(_filter(values?.categories, { isCheck: 1 }), 'key'),
          ','
        );

        setVideosList([]);
        setCategories(checkcategories);
        setFilterExpanded(false);
        setScrollPage(1);

        router.push(
          `/emotional-well-being/journey-videos?CAT=${catLayout}&sort_by=${
            sort_by || EMPTY_STRING
          }&duration_min=${values?.duration[0]}&duration_max=${
            values?.duration[1]
          }&categories=${encodeURIComponent(checkcategories)}`
        );

        if (values?.search) {
          searchVideo(values.search);
        } else {
          setLoading(true);
          setFilterBtnLoading(true);
          await setDefaultValue(
            true,
            values.search,
            values.duration[1],
            values.duration[0],
            checkcategories,
            sort_by,
            1
          );
        }
      } catch (error) {
        // Optionally show user feedback
      }
    },
  });

  const handleSliderChange = (event: Event, newValue: any) => {
    if (Array.isArray(newValue)) {
      formik?.setFieldValue('duration', newValue);
    }
  };

  const bookMarkClick = async (itemId: any, settings: boolean) => {
    try {
      setFavLoading((prev: any) => ({ ...prev, [itemId]: true }));
      const payload = {
        user_id: user?.id,
        video_id: itemId,
        form_status: 1,
      };
      setIconChange((prev) => !prev);
      const { data: bookmarkResponse } = await getListQuery(
        'user/settings/toggle-favorites',
        payload
      );
      if (bookmarkResponse?.success === 1) {
        const updateReocrd = _find(
          videosList,
          (item: any) => item?.id === itemId
        );
        if (updateReocrd) {
          updateReocrd['settings']['status'] = !settings;
        }
      }
    } catch (error) {
      setFavLoading(false);
      serverErrorToast(error);
    }
    setFavLoading(false);
  };

  useEffect(() => {
    if (!isMobile) {
      setFilterExpanded(false);
    }
  }, [isMobile]);

  const searchVideo = (search: any) => {
    setVideosList([]);
    if (!search) {
      formik?.setFieldValue('search', '');
      setScrollPage(1);
      setVideosList([]);
      setLoading(true);
      setDefaultValue(
        false,
        '',
        formik?.values?.duration[1],
        formik?.values?.duration[0],
        categories,
        sort_by,
        1
      );

      return;
    }
    setLoading(true);
    setFilterBtnLoading(true);
    router.push(
      `/emotional-well-being/journey-videos?CAT=${catLayout}&sort_by=${sort_by}&duration_min=${formik?.values?.duration[0]}&duration_max=${formik?.values?.duration[1]}&categories=${categories}&search=${search}`
    );
    setDefaultValue(
      true,
      search,
      formik?.values?.duration[1],
      formik?.values?.duration[0],
      categories,
      sort_by,
      1
    );
  };

  const PAGE_LIMIT = paginationData?.pages;
  const handleScroll = useCallback(
    _throttle(() => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      if (scrollTop + clientHeight >= scrollHeight - 10 && !loading) {
        if (PAGE_LIMIT && scrollPage < PAGE_LIMIT) {
          const newPage = scrollPage + 1;
          setScrollPage(newPage);
          setDefaultValue(
            true,
            formik?.values?.search || '',
            formik?.values?.duration[1],
            formik?.values?.duration[0],
            categories || category,
            sort_by,
            newPage
          );
        }
      }
    }, 300), // Throttle interval
    [scrollPage, loading, PAGE_LIMIT, formik, categories, category, sort_by]
  );

  useEffect(() => {
    if (filterExpanded) return;
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  // useEffect(() => {

  //   setDefaultValue();
  //   fetchCategories();
  //   setFilterBtnLoading(false);
  // }, [isMobile]);

  useEffect(() => {
    if (categoriesList?.checks?.length > 0) {
      const checklist = categoriesList?.checks?.filter(
        (item: any) => item?.isCheck === 1
      );
      const selectedCategories = _map(checklist, (item: any) => item?.name);
      setCategories(selectedCategories.join(','));
    }
  }, [categoriesList]);

  const handleCancel = () => {
    // if nothing is selected or filtered then return
    if (
      !formik?.values?.search &&
      !formik?.values?.duration[0] &&
      !formik?.values?.duration[1] &&
      !categories
    ) {
      return;
    }
    setCategories(null);
    formik?.setFieldValue('search', '');
    formik.setFieldValue('searchStr', '');
    if (formik?.values?.categories?.length > 0) {
      fetchCategories();
    }
    setCategoriesList({
      id: '1',
      title: 'Categories',
      checks: _map(categoriesList?.checks, (item: any) => ({
        ...item,
        isCheck: 0,
      })),
    });
    if (
      formik?.values?.search === '' &&
      sort_by === null &&
      (categories === null || categories === '') &&
      category === null
    ) {
      return;
    } else {
      setDefaultValue(false, '', NULL, NULL, NULL, 1, 1);
    }
    setScrollPage(1);
    setFilterExpanded(false);
    router.push(`/emotional-well-being/journey-videos?CAT=${catLayout}`);
    formik.setFieldValue('categories', []);
    formik.setFieldValue('duration', [
      categoDuration?.durationMin || NULL,
      categoDuration?.durationMax || NULL,
    ]);
  };

  const SortingFilter = (sort: any) => {
    setVideosList([]);
    router.push(
      `/emotional-well-being/journey-videos?CAT=${catLayout}&sort_by=${sort}&duration_min=${formik?.values?.duration[0]}&duration_max=${formik?.values?.duration[1]}&categories=${categories}`
    );
    setDefaultValue(
      false,
      formik?.values?.search,
      formik?.values?.duration[1],
      formik?.values?.duration[0],
      categories,
      sort,
      1
    );
    setScrollPage(1);
    setSorting(sort);
  };

  const renderSearchComponent = () => {
    return (
      <SearchInput
        placeholder='Search'
        minWidth='50%'
        height='46px'
        formik={formik}
        name='search'
        padding='0px 0px 0px 0px'
        onClear={() => {
          searchVideo(''), handleCancel(), formik?.setFieldValue('search', '');
        }}
        onChange={(e: any) => searchVideo(e.target.value)}
        getClear={formik?.values?.search}
      />
    );
  };

  const titleName: any = _filter(
    categoryListLength,
    (item: any) => item?.id === Number(catLayout)
  );

  const filterChipStyles: React.CSSProperties = {
    cursor: 'pointer',
    backgroundColor: 'var(--theme-opacity-10)',
    padding: '6px 12px',
    borderRadius: '4px',
    color: 'var(--theme-color)',
    marginRight: '8px',
  };

  return (
    <UserContainer
      pageTitle={'Emotional Well-Being'}
      plugin={'Emotionalwellbeing'}
    >
      <CardStyled
        ref={topScrollRef}
        ModelTitle={
          <Fragment>
            {categoryListLength.length > 1 && (
              <IconButtonStyled
                onClick={() => {
                  router.push(`/emotional-well-being/dashboard`);
                }}
              >
                <BackSvg fillColor='var(--icon-opacity)' />
              </IconButtonStyled>
            )}{' '}
            {t(
              `Emotional Well-Being_${user?.org_id}`,
              matchedTitlesMap['Emotionalwellbeing'] || 'Emotional Well-Being'
            )}
            {!listLoading && ' - ' + titleName[0]?.title}
          </Fragment>
        }
      >
        <Form onSubmit={formik?.handleSubmit}>
          <Grid
            container
            spacing={2}
            marginTop={1}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            <Grid size={{ xs: 12 }}>
              <Grid container spacing={1} justifyContent='space-between' mb={2}>
                {!isMobile && (
                  <Grid size={{ xs: 6 }}>{renderSearchComponent()}</Grid>
                )}
                <Grid
                  size={{ xs: 12, sm: 6, md: 6 }}
                  className={'flex-align-justify-right'}
                >
                  {/* Clear All Filter */}
                  {formik?.values?.categories?.length > 0 && category && (
                    <Typography
                      variant='caption'
                      fontWeight={500}
                      style={filterChipStyles}
                      onClick={() => {
                        handleCancel();
                      }}
                      display='flex'
                      alignItems='center'
                      gap={0.5}
                      lineHeight={0}
                    >
                      <HighlightOffIcon fontSize='small' />{' '}
                      {t('Clear All Filter')}
                    </Typography>
                  )}

                  {!_isEmpty(sort_by) && sort_by !== '1' && (
                    <Typography
                      variant='caption'
                      fontWeight={500}
                      style={filterChipStyles}
                      onClick={() => {
                        SortingFilter('');
                      }}
                      display='flex'
                      alignItems='center'
                      gap={0.5}
                      lineHeight={0}
                    >
                      <HighlightOffIcon fontSize='small' /> {t('Clear Sorting')}
                    </Typography>
                  )}
                  <TaskAdvanceFilter
                    loading={loading}
                    formik={formik}
                    icon={
                      <ActionButton
                        icon={<FilterListOutlinedIcon />}
                        title={t('Filter')}
                        mr='18px'
                      />
                    }
                    menuAnchor='right'
                  >
                    <EmotioFilterComponent
                      formik={formik}
                      handleSliderChange={handleSliderChange}
                    />
                  </TaskAdvanceFilter>

                  <TaskAdvanceFilter
                    loading={loading}
                    formik={formik}
                    icon={
                      <ActionButton icon={<SortIcon />} title={t('Sort')} />
                    }
                    menuAnchor='right'
                    showHeader={false}
                  >
                    <SortMenuContent
                      SortList={SortList}
                      sorting={sorting}
                      onSort={(id: any) => SortingFilter(id)}
                    />
                  </TaskAdvanceFilter>
                </Grid>
              </Grid>
              <Grid
                container
                columns={{ xs: 4, sm: 8, md: 12 }}
                spacing={2}
                mt={1}
                // key={iconChange ? 1 : 0}
              >
                {loading ? (
                  _map([1, 2, 3, 4, 5, 6], (index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                      <VideoSkeleton />
                    </Grid>
                  ))
                ) : videosList?.length === 0 && formik?.values?.search ? (
                  <Grid size={{ xs: 12 }} textAlign='center'>
                    {t('No search results found')}
                  </Grid>
                ) : !paginationLoading &&
                  videosList?.length === 0 &&
                  !loading ? (
                  <Grid size={{ xs: 12 }} textAlign='center'>
                    {t('Videos Not Available')}
                  </Grid>
                ) : !videosList ? (
                  <Fragment>
                    <Grid size={{ xs: 12 }} textAlign='center'>
                      <NoDataFoundSvg line1='No Data' line2='Available' />
                    </Grid>
                  </Fragment>
                ) : (
                  _map(videosList, (item: any, index) => {
                    let settings = item?.settings?.status;
                    const { id } = item || {};
                    const isBookmarked = bookmarkedItems[id];
                    const isLoading = favLoading[id];

                    return (
                      <Fragment>
                        <VideoCard
                          item={item}
                          navigateRoute={`../emotional-well-being/${item?.id}`}
                          bookMarkClick={bookMarkClick}
                          loading={isLoading}
                          settings={settings}
                          callFrom='emo_wellbeing'
                          showBgColor={false}
                        />
                      </Fragment>
                    );
                  })
                )}
                {paginationLoading &&
                  videosList?.length !== 0 &&
                  _map([1, 2, 3], (index) => (
                    <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                      <VideoSkeleton />
                    </Grid>
                  ))}
              </Grid>
            </Grid>
          </Grid>
        </Form>
      </CardStyled>
    </UserContainer>
  );
};

export default EmotionalWllBeingModule;
