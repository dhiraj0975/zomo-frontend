'use client';

import { useApiQueries } from '@/api';
import CardStyled from '@/components/Card';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _head from 'lodash/head';
import _last from 'lodash/last';
import _has from 'lodash/has';
import _isArray from 'lodash/isArray';
import _isEmpty from 'lodash/isEmpty';

import LeftFlipComponent from '../../../component/LeftFlip';
import NavbarMenuFilter from '@/components/Header/NavbarMenuFilter';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import { useTranslation } from '@/contexts/LangContext';
import { findKeyInTree } from '@common/helpers/defaults';
import BorderedTreeView from '@/components/TreeView';
import { NULL } from '@common/constants/defaults';
import useLangTranslation from '@/contexts/useLangTranslation';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const EmotionalLeftLayout = ({ carId, title, handleBackClick }: any) => {
  const { getListQuery } = useApiQueries();
  useLangTranslation({
    menu: ['Emotionalwellbeing'],
    sub_menu: {
      Emotionalwellbeing: ['Emotionalwellbeing'],
    },
  });
  const { matchedTitlesMap } = NavbarMenuFilter();
  const tabsParams = useSearchParams();
  const catLayout = carId;
  const titleLayout: any = title;
  const serverErrorToast = useServerToast();
  // <-- start loading as true so first render shows skeleton
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [leftList, setLeftList] = useState<any>([]);
  const [postFlip, setpostFlip] = useState<any>([]);
  const { t } = useTranslation();
  const [expandedItems, setExpandedItems] = useState<any>([]);
  const [selectedItems, setSelectedItems] = useState<any>(NULL);
  const [flipCardLoading, setFlipCardLoading] = useState(false);

  const fetchCategoriesList = async () => {
    try {
      setLoading(true);
      const categoriesResponse = await getListQuery(
        'emotional-wellbeing/category/category-list',
        {
          org_id: user?.org_id,
          id: catLayout,
          layout_type: '2',
          user_id: user?.id,
        }
      );

      if (categoriesResponse?.data?.success === 1) {
        const categoriesList = categoriesResponse.data.data || [];

        // compute expanded ids and first selected id without side-effects in traversal
        const { ids, selectedId } = extractFirstIds(categoriesList);

        setLeftList(categoriesList);
        setExpandedItems(ids);
        if (selectedId) setSelectedItems(selectedId);
      } else {
        serverErrorToast(categoriesResponse?.data?.message);
        setLeftList([]); // clear old data
      }
    } catch (error) {
      serverErrorToast(error);
      setLeftList([]); // prevent stale data
    } finally {
      setLoading(false); // always reset loading
    }
  };

  useEffect(() => {
    fetchCategoriesList();
  }, []);

  // safer extract that returns both ids array and the first selected id (if any)
  function extractFirstIds(menu: any) {
    const result: any[] = [];
    let selectedId: any = NULL;

    function traverse(items: any) {
      if (_isArray(items) && items.length > 0) {
        const firstItem = _head(items);
        // if the first item has posts, capture its id to select it later
        if (_has(firstItem, 'post') && !_isEmpty(firstItem.post)) {
          selectedId = firstItem?.id;
        }
        if (_has(firstItem, 'submenu')) {
          if (_has(firstItem, 'id')) {
            result.push(firstItem?.id);
          }
          traverse(firstItem?.submenu);
        }
      }
    }

    traverse(menu);
    return { ids: result, selectedId };
  }

  // only run the postFlip logic when leftList has data
  useEffect(() => {
    setFlipCardLoading(true);

    if (!_isArray(leftList) || leftList.length === 0) {
      setpostFlip([]); // no posts yet
      setFlipCardLoading(false);
      return;
    }

    try {
      const defaultCard = findKeyInTree(leftList[0], 'post') || [];
      setpostFlip(defaultCard);
    } finally {
      setFlipCardLoading(false);
    }
  }, [leftList]);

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
          <Grid container spacing={3} marginTop={2}>
            <Grid size={{ xs: 2.3 }}>
              <Skeleton
                variant='rectangular'
                width='100%'
                height={440}
                sx={{ borderRadius: '30px' }}
              />
            </Grid>
            {_map(new Array(3), (item, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Skeleton
                  variant='rectangular'
                  width='100%'
                  height={240}
                  sx={{ borderRadius: '30px' }}
                />
              </Grid>
            ))}
          </Grid>
        ) : leftList && leftList.length > 0 ? (
          <Grid container spacing={3} marginTop={1}>
            <Grid size={{ xs: 12, md: 3 }}>
              <CardStyled
                height='100%'
                backgroundColor={'var(--body-background-color)'}
                boxShadow='none'
              >
                <Box>
                  <Typography variant='h3' fontWeight={500}>
                    {t('Categories')}
                  </Typography>
                </Box>
                <Box mt={3}>
                  <BorderedTreeView
                    list={leftList}
                    onClick={(item: any) => {
                      setpostFlip(item?.post);
                    }}
                    handleExpandedItemsChange={(
                      event: React.SyntheticEvent,
                      itemIds: string[]
                    ) => {
                      setSelectedItems(_last(itemIds));
                      setExpandedItems(itemIds || []);
                    }}
                    expandedItems={expandedItems}
                    selectedItems={selectedItems}
                  />
                </Box>
              </CardStyled>
            </Grid>
            <Grid size={{ xs: 12, md: 9 }} spacing={3}>
              <Grid container spacing={3}>
                {postFlip && postFlip?.length > 0 ? (
                  _map(postFlip, (item: any) => {
                    return (
                      <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item?.id}>
                        <LeftFlipComponent data={item} />
                      </Grid>
                    );
                  })
                ) : (
                  <Grid size={{ xs: 12 }} textAlign='center'>
                    {flipCardLoading && leftList.length > 0 && (
                      <NoDataFoundSvg line1='Post Not' line2='Available' />
                    )}
                  </Grid>
                )}
              </Grid>
            </Grid>
          </Grid>
        ) : (
          <Grid size={{ xs: 12 }} textAlign='center'>
            <NoDataFoundSvg line1='Categories Not' line2='Available' />
          </Grid>
        )}
      </CardStyled>
    </div>
  );
};

export default EmotionalLeftLayout;
