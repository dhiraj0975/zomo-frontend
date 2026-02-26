'use client';

import CardStyled from '@/components/Card';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Grid from '@mui/material/Grid';
import { Fragment, useEffect, useRef, useState } from 'react';
import _map from 'lodash/map';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import ActionButton from '@/components/Table/actionButton';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import SearchInput from '@/components/Input/searchInput';
import { useFormik } from 'formik';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { Form } from '@/styles/common';
import {
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';
import { useRouter, useSearchParams } from 'next/navigation';
import { BackSvg } from '@/images/module';
import useLangTranslation from '@/contexts/useLangTranslation';
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';
import VideoSkeleton from '../../component/LeftFlip/VideoSkeleton';
import UserContainer from '@/components/Container/userContainer';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _split from 'lodash/split';
import _includes from 'lodash/includes';
import IconButtonStyled from '@/components/IconButton';
import { useTranslation } from '@/contexts/LangContext';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import VideoCard from '../../component/VideoCard';
import _join from 'lodash/join';
import _isEmpty from 'lodash/isEmpty';
import SortIcon from '@mui/icons-material/Sort';
import TaskAdvanceFilter from '@/components/TaskAdvanceFilter';
import MediaFilterComponent, {
  SortMenuContent,
} from './components/MediaFilterComponent';

const SortList = [
  { id: '', title: 'Show All' },
  { id: '1', title: 'Category Rating' },
  { id: '2', title: 'Series Rating' },
  { id: '3', title: 'Favorites' },
];

const FitnessVideosModule = () => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Media'],
    sub_menu: {
      Media: ['Media', 'Fitnessvideos'],
    },
  });
  const { t } = useTranslation();
  const router = useRouter();
  const tabsParams = useSearchParams();
  const { user } = useAuth();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  let getseries = tabsParams.get('series');
  const { matchedTitlesMap } = NavbarMenuFilter();
  const [expanded, setExpanded] = useState<string | false | any>(1);
  const [loading, setLoading] = useState(false);
  const [bookmarkedItems, setBookmarkedItems] = useState<any>({});
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const [paginationLoading, setPaginationLoading] = useState(false);
  const [searchVideos, setSearchVideos] = useState<any>('');
  const [ratings, setRatings] = useState<any>({});
  const [favLoading, setFavLoading] = useState<any>({});
  const [filterExpanded, setFilterExpanded] = useState(false);

  const sort_by = tabsParams.get('sort_by');
  const category = tabsParams.get('categories');
  const focus = tabsParams.get('focus');
  const squipment = tabsParams.get('squipment');

  const [scrollDown, setScrollDown] = useState(false);
  const [finalVideoList, setFinalVideoList] = useState<any[]>([]);
  const [sorting, setSorting] = useState<any>(sort_by || '');
  const [checkcategories, setCheckCategories] = useState<any>(category || '');
  const [checkfocus, setCheckFocus] = useState<any>(focus || '');
  const [checksquipment, setCheckSquipment] = useState<any>(squipment || '');
  const [displayLabel, setDisplayLabel] = useState<any>(EMPTY_STRING);
  const [categoriesData, setCategoriesData] = useState<any>([]);
  const [paginationData, setPaginationData] = useState<any>({
    page: 1,
    pages: 0,
    limit: 50,
    total: 0,
  });
  const topScrollRef = useRef<HTMLDivElement | null>(null);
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
  }, [categoriesData]);

  const initialValues = {
    sort_by: NULL,
    categories: category || [],
    focus: focus || [],
    squipment: squipment || [],
    search: '',
    searchStr: '',
  };

  const fetchAllCategories = async () => {
    try {
      const response = await getListQuery('/media/category/list', {
        org_id: user?.org_id,
      });
      if (response?.data?.success === 1) {
        const categories = response?.data?.data;
        setCategoriesData(categories);
      }
    } catch (error) {
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    fetchAllCategories();
  }, []);

  const getFilteredNames = (list: any) => {
    return _filter(list?.checks || [], (item) => item?.isCheck === 1).map(
      (item) => item?.name
    );
  };

  const displayLabelSet = (
    categoriesList: any,
    focusList: any,
    squipmentList: any
  ) => {
    const allSelectedFilters = [
      ...(checkcategories ? getFilteredNames(categoriesList) : []),
      ...(checkfocus ? getFilteredNames(focusList) : []),
      ...(checksquipment ? getFilteredNames(squipmentList) : []),
    ];
    allSelectedFilters.length > 1
      ? setDisplayLabel('Filter By')
      : allSelectedFilters.length === 1
      ? setDisplayLabel(allSelectedFilters.join(', '))
      : setDisplayLabel('Recommended Videos');
  };

  const videoListData = async (
    page = 1,
    search: any = null,
    sort_by = sorting,
    categories: any = checkcategories || '',
    focus: any = checkfocus || '',
    squipment: any = checksquipment || '',
    series: any = getseries || null
  ) => {
    if (!scrollDown) {
      setLoading(true);
    }
    setPaginationLoading(true);
    const payload = {
      org_id: user?.org_id,
      user_id: user?.id,
      page,
      search_str: search || '',
      sort_by: sort_by || '',
      categories,
      focus,
      equipment: squipment,
      series,
    };
    try {
      const response = await getListQuery(
        '/media-fitness/videos/paginate',
        payload
      );
      if (response?.data?.success) {
        setPaginationLoading(false);
        const {
          data: {
            data: { list, page, pages, limit, total },
          },
        } = response;
        setFinalVideoList((prev) => (scrollDown ? [...prev, ...list] : list));
        setLoading(false);
        setScrollDown(false);
        return setPaginationData({
          page,
          pages,
          limit,
          total,
        });
      }
      setLoading(false);
      setScrollDown(false);
      setPaginationData(null);
    } catch (error) {
      setLoading(false);
      setScrollDown(false);
      setPaginationLoading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (scrollDown && paginationData?.total > 0) {
      videoListData(
        paginationData?.page + 1,
        searchVideos,
        sort_by,
        checkcategories,
        checkfocus,
        checksquipment
      );
    }
  }, [scrollDown]);

  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight;
    const clientHeight = window.innerHeight;
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      if (paginationData?.pages !== paginationData?.page) {
        setScrollDown(true);
      }
    }
  };

  const formik = useFormik({
    initialValues,
    onSubmit: async (values: any) => {
      const checkcategories = _join(
        _map(_filter(values?.categories, { isCheck: 1 }), 'key'),
        ','
      );
      setCheckCategories(checkcategories);
      const checkfocus = _join(
        _map(_filter(values?.focus, { isCheck: 1 }), 'key'),
        ','
      );
      setCheckFocus(checkfocus);

      const checksquipment = _join(
        _map(
          _filter(values?.squipment || values?.quipment, { isCheck: 1 }),
          'key'
        ),
        ','
      );
      setCheckSquipment(checksquipment);

      setFilterExpanded(false);
      router.push(
        `/fitness-videos/fitness-journey-videos?search=${
          values?.search
        }&sort_by=${
          sort_by || EMPTY_STRING
        }&categories=${checkcategories}&focus=${checkfocus}&squipment=${checksquipment}`
      );

      // for showing the filter by label start
      // displayLabelSet(categoriesList, focusList, squipmentList);
      // for showing the filter by label end
      setLoading(true);
      if (values?.search) {
        searchVideo(values?.search);
      } else {
        try {
          if (
            checkcategories ||
            checkfocus ||
            checksquipment ||
            formik.values?.categories ||
            formik.values?.focus ||
            formik.values?.squipment
          ) {
            setFinalVideoList([]);
            await videoListData(
              1,
              null,
              sort_by,
              checkcategories,
              checkfocus,
              checksquipment
            );
            setLoading(false);
            setLoading(false);
          } else {
            errorToast('Please select atleast one filter');
            setLoading(false);
          }
        } catch (error) {
          errorToast('Failed to Filter,contact admin');
          setLoading(false);
          serverErrorToast(error);
        }
      }
    },
  });

  const searchVideo = (search: any) => {
    setSearchVideos(search);
    videoListData(
      1,
      search,
      sort_by,
      checkcategories,
      checkfocus,
      checksquipment
    );
    setLoading(false);
  };

  const handleSorting = (sort: any) => {
    setFinalVideoList([]);
    if (sort != undefined) {
      setSorting(sort);

      router.push(
        `/fitness-videos/fitness-journey-videos?search=${formik.values?.search}&sort_by=${sort}&categories=${checkcategories}&focus=${checkfocus}&squipment=${checksquipment}`
      );
      videoListData(
        1,
        searchVideos,
        sort,
        checkcategories,
        checkfocus,
        checksquipment
      );
    } else {
      setSorting(sort);
      router.push('/fitness-videos/fitness-journey-videos');
      videoListData(
        1,
        searchVideos,
        null,
        checkcategories,
        checkfocus,
        checksquipment
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    if (!isMobile) {
      setFilterExpanded(false);
    }
  }, [isMobile]);

  const bookMarkClick = async (itemId: any, settings: boolean) => {
    try {
      setFavLoading((prev: any) => ({ ...prev, [itemId]: true }));
      const payload = {
        user_id: user?.id,
        video_id: itemId,
        form_status: 2,
      };
      const { data: bookmarkResponse } = await getListQuery(
        'user/settings/toggle-favorites',
        payload
      );
      if (bookmarkResponse?.success === 1) {
        const updateReocrd = _find(
          finalVideoList,
          (item: any) => item?.id === itemId
        );
        successToast(bookmarkResponse?.data?.message);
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

  const handleRatingChange = (itemId: any, newValue: any) => {
    setRatings((prev: any) => ({
      ...prev,
      [itemId]: newValue,
    }));
  };
  const handleSearchClear = () => {
    searchVideo(null);
    setLoading(false);
    setFilterExpanded(false);
  };

  const handleNewClear = () => {
    setFinalVideoList([]);
    setSearchVideos('');
    videoListData(1, null, sorting, null, null, null);
    setLoading(false);
    sort_by
      ? router.push(`/fitness-videos/fitness-journey-videos?sort_by=${sorting}`)
      : router.push('/fitness-videos/fitness-journey-videos');
    formik.setFieldValue('categories', []);
    formik.setFieldValue('focus', []);
    formik.setFieldValue('squipment', []);
    setCheckCategories(null);
    setCheckFocus(null);
    setCheckSquipment(null);
  };

  const renderSearchComponent = () => {
    return (
      <SearchInput
        placeholder='Search'
        height='46px'
        width='auto'
        maxWidth='400px'
        value={searchVideos}
        formik={formik}
        name='search'
        padding='0px 0px 0px 0px'
        onClear={handleSearchClear}
        onChange={(e: any) => {
          searchVideo(e?.target?.value);
        }}
      />
    );
  };

  const filterChipStyles: React.CSSProperties = {
    cursor: 'pointer',
    backgroundColor: 'var(--theme-opacity-10)',
    padding: '6px 12px',
    borderRadius: '4px',
    color: 'var(--theme-color)',
    marginRight: '8px',
  };

  return (
    <UserContainer pageTitle={'Media'} plugin={'Media'}>
      <CardStyled
        ref={topScrollRef}
        ModelTitle={
          <Grid container spacing={2} justifyContent={'space-between'}>
            <Grid>
              {filterExpanded ? (
                <Typography variant='h6' fontWeight={500} mb={2}>
                  <IconButtonStyled
                    onClick={() => {
                      setFilterExpanded(false);
                    }}
                  >
                    <BackSvg fillColor='var(--icon-opacity)' />
                  </IconButtonStyled>{' '}
                  {t(
                    `Media_${user?.org_id}`,
                    matchedTitlesMap['Media'] || 'Media'
                  )}
                </Typography>
              ) : (
                <Fragment>
                  {!_isEmpty(categoriesData) ? (
                    <IconButtonStyled
                      onClick={() => {
                        router.push('/fitness-videos/dashboard');
                      }}
                    >
                      <BackSvg fillColor='var(--icon-opacity)' />
                    </IconButtonStyled>
                  ) : null}
                  {t(
                    `Media_${user?.org_id}`,
                    matchedTitlesMap['Media'] || 'Media'
                  )}{' '}
                  -{' '}
                  {t(
                    `Fitness Videos_${user?.org_id}`,
                    matchedTitlesMap['Media'] || 'Fitness Videos'
                  )}
                </Fragment>
              )}
            </Grid>
          </Grid>
        }
      >
        <Form onSubmit={formik.handleSubmit}>
          {/* {isMobile && filterExpanded && renderFilterComponent()} */}
          {!filterExpanded && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12 }}>
                <Grid
                  container
                  spacing={1}
                  justifyContent='space-between'
                  mb={3}
                >
                  <Grid size={{ xs: 6 }}>{renderSearchComponent()}</Grid>

                  <Grid size={{ xs: 6 }} className='flex-align-justify-right'>
                    {/* Clear All Filter */}
                    {(formik?.values?.categories?.length ||
                      formik?.values?.focus?.length ||
                      formik?.values?.squipment?.length) > 0 &&
                      (category || focus || squipment) && (
                        <Typography
                          variant='caption'
                          fontWeight={500}
                          style={filterChipStyles}
                          onClick={handleNewClear}
                          display='flex'
                          alignItems='center'
                          gap={0.5}
                          lineHeight={0}
                        >
                          <HighlightOffIcon fontSize='small' />{' '}
                          {t('Clear All Filter')}
                        </Typography>
                      )}

                    {/* Clear Sorting */}
                    {sort_by && (
                      <Typography
                        variant='caption'
                        fontWeight={500}
                        style={filterChipStyles}
                        onClick={() => handleSorting('')}
                        display='flex'
                        alignItems='center'
                        gap={0.5}
                        lineHeight={0}
                      >
                        <HighlightOffIcon fontSize='small' />{' '}
                        {t('Clear Sorting')}
                      </Typography>
                    )}

                    {/* Filter Popup */}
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
                      <MediaFilterComponent
                        formik={formik}
                        handleCancel={handleNewClear}
                      />
                    </TaskAdvanceFilter>

                    {/* Sort Popup */}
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
                        onSort={(id: any) => handleSorting(id)}
                      />
                    </TaskAdvanceFilter>
                  </Grid>
                </Grid>
                <Grid container spacing={3} mt={1}>
                  {loading ? (
                    _map([1, 2, 3, 4, 5, 6], (_, index) => (
                      <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3 }} key={index}>
                        <VideoSkeleton />
                      </Grid>
                    ))
                  ) : finalVideoList?.length === 0 && searchVideos ? (
                    <Grid size={{ xs: 12 }} textAlign='center'>
                      {t('No search results found')}
                    </Grid>
                  ) : !paginationLoading &&
                    finalVideoList?.length === 0 &&
                    !loading ? (
                    <Grid size={{ xs: 12 }} textAlign='center'>
                      {t('Fitness video not found')}
                    </Grid>
                  ) : !finalVideoList ? (
                    <Grid size={{ xs: 12 }} textAlign='center'>
                      <NoDataFoundSvg line1='No Data' line2='Available' />
                    </Grid>
                  ) : (
                    _map(finalVideoList, (item: any, index: any) => {
                      let settings = item?.settings?.status;
                      const { id } = item || {};
                      const isLoading = favLoading[id];

                      return (
                        <Fragment key={index}>
                          <VideoCard
                            item={item}
                            handleRatingChange={handleRatingChange}
                            navigateRoute={`../fitness-videos/${item?.id}`}
                            bookMarkClick={bookMarkClick}
                            loading={isLoading}
                            settings={settings}
                            callFrom='fitness'
                            showBgColor={false}
                          />
                        </Fragment>
                      );
                    })
                  )}
                  {paginationLoading &&
                    _map([1, 2, 3, 4], (_, index) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
                        <VideoSkeleton />
                      </Grid>
                    ))}
                </Grid>
              </Grid>
            </Grid>
          )}
        </Form>
      </CardStyled>
    </UserContainer>
  );
};

export default FitnessVideosModule;
