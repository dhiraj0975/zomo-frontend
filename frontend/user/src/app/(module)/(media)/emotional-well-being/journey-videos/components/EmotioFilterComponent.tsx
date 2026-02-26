import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import { Box, Skeleton, Stack, TextField, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import Button from '@/components/Button';
import { useTranslation } from '@/contexts/LangContext';
import { useApiQueries } from '@/api';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _toLower from 'lodash/toLower';
import { useRouter, useSearchParams } from 'next/navigation';
import useAuth from '@/contexts/useAuth';
import { useServerToast } from '@/utils/serverError';
import _split from 'lodash/split';
import SliderComponent from '@/components/Slider';

const checkListSkeleton = () => {
  return (
    <Box sx={{ maxHeight: 300, overflowY: 'hidden' }}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Box key={i} display='flex' alignItems='center' mb={3}>
          <Skeleton
            variant='rectangular'
            width={22}
            height={22}
            sx={{ mr: 1, borderRadius: 0.5 }}
          />
          <Skeleton
            variant='rectangular'
            height={22}
            width='100%'
            sx={{ borderRadius: 1 }}
          />
        </Box>
      ))}
    </Box>
  );
};

export const SortMenuContent = ({
  SortList,
  sorting,
  onSort,
  popupState,
}: any) => {
  const { t } = useTranslation();
  return (
    <Box>
      {_map(SortList, (item) => (
        <Box
          key={item.id}
          onClick={() => {
            onSort(item.id);
            popupState.close(); // This closes the menu
          }}
          sx={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor:
              sorting === item.id ? 'var(--theme-opacity-10)' : 'transparent',
            color:
              sorting === item.id
                ? 'var(--theme-color)'
                : 'var(--body-text-color)',
          }}
        >
          {t(item.title)}
        </Box>
      ))}
    </Box>
  );
};

const EmotioFilterComponent = ({
  formik,
  popupState,
  handleSliderChange,
}: any) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { getListQuery } = useApiQueries();
  const tabsParams = useSearchParams();
  const catLayout = tabsParams.get('CAT');
  const { user } = useAuth();
  const serverErrorToast = useServerToast();

  const [originalLists, setOriginalLists] = useState<any>({
    categories: [],
  });
  const [lists, setLists] = useState<any>({
    categories: originalLists.categories,
  });

  const [categoDuration, setCategoDuration] = useState<any>(null);
  const selectedCat = _map(_split(tabsParams.get('categories'), ','), String);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data: categoriesResponse } = await getListQuery(
        'emotional-wellbeing/post/list',
        {
          org_id: user?.org_id,
          cat_id: catLayout,
        }
      );

      if (categoriesResponse?.success === 1) {
        setLoading(false);
        const categories = categoriesResponse.data.map((o: any) => ({
          key: String(o.maincollection),
          name: o.maincollectionT || o.maincollection,
          isCheck: selectedCat.includes(String(o.maincollection)) ? 1 : 0,
        }));

        setCategoDuration(categoriesResponse?.duration);

        setOriginalLists({ categories });
        setLists({ categories });

        formik.setFieldValue(
          'categories',
          categories.filter((item: any) => item.isCheck)
        );
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSearch = (e: any) => {
    const value = e.target.value.toLowerCase();
    formik.setFieldValue('searchStr', e.target.value);

    if (!value) {
      setLists(originalLists);
      return;
    }

    // Case-insensitive filter
    const filtered = _isEmpty(value)
      ? originalLists?.categories
      : _filter(originalLists?.categories, (item) =>
          _includes(_toLower(item?.name || ''), _toLower(value))
        );
    setLists((prev: any) => ({
      ...prev,
      categories: filtered,
    }));
  };

  const clearAll = () => {
    formik.setFieldValue('categories', []);
    formik.setFieldValue('duration', [
      categoDuration?.durationMin,
      categoDuration?.durationMax,
    ]);
    formik.setFieldValue('searchStr', '');
    const reset = (list: any[]) => list?.map((i) => ({ ...i, isCheck: 0 }));

    setLists({
      categories: reset(originalLists.categories),
    });
    if (popupState?.close) {
      popupState.close();
    }
    formik.submitForm();
  };

  return (
    <Box minWidth={{ xs: 200, sm: 400 }}>
      <Box sx={{ flex: 1 }}>
        <Stack mb={loading ? 3 : 1}>
          <Typography fontWeight={500}>{t(`Duration (Min)`)}</Typography>
        </Stack>
        <Stack mb={2}>
          {loading ? (
            <Skeleton
              variant='rectangular'
              height={10}
              width='100%'
              sx={{ borderRadius: 1 }}
            />
          ) : (
            <Box mt={{ xs: 2, sm: 0 }}>
              <Stack
                direction={'row'}
                justifyContent='space-between'
                mb={-2}
                sx={{ width: '100%' }}
              >
                <Stack>
                  <Typography variant='caption' color='var(--body-text-color)'>
                    {t('Min')} : {categoDuration?.durationMin}
                  </Typography>
                </Stack>
                <Stack>
                  <Typography
                    variant='caption'
                    color='var(--body-text-color)'
                    textAlign='right'
                  >
                    {t('Max')} : {categoDuration?.durationMax}
                  </Typography>
                </Stack>
              </Stack>
              <SliderComponent
                min={categoDuration?.durationMin}
                max={categoDuration?.durationMax}
                name='duration'
                value={formik?.values?.duration}
                onChange={handleSliderChange}
              />
            </Box>
          )}
        </Stack>
        {/* SEARCH BOX */}
        <TextField
          placeholder={t('Search here')}
          size='small'
          fullWidth
          value={formik.values.searchStr}
          onKeyDown={(e: React.KeyboardEvent) => {
            e.stopPropagation();
          }}
          onChange={handleSearch}
          sx={{
            mb: 1,
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                border: '0px',
                backgroundColor: 'var(--theme-opacity-10)',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'var(--theme-color)',
                borderWidth: '2px',
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <SearchIcon
                  style={{
                    fontSize: 20,
                    marginRight: 8,
                    color: 'var(--theme-color)',
                  }}
                />
              ),
            },
          }}
        />

        {/* LISTING */}
        <Box
          id='right-listing'
          sx={{ maxHeight: 300, overflowY: 'auto', mt: 2, minHeight: 200 }}
        >
          {loading ? (
            checkListSkeleton()
          ) : !_isEmpty(lists.categories) ? (
            <CheckBoxGroup
              name={'categories'}
              list={lists.categories}
              fontSize='14px'
              fontWeight='400'
              onClick={(newList: any) => {
                formik.setFieldValue('categories', newList);
                setLists((prev: any) => ({
                  ...prev,
                  ['categories']: newList,
                }));
              }}
            />
          ) : (
            <Typography variant='body2' color='var(--body-text-color)'>
              {t('Categories Not Available')}
            </Typography>
          )}
        </Box>
      </Box>

      {/* FOOTER */}
      <Box
        display='flex'
        justifyContent='space-between'
        mt={2}
        alignItems='center'
      >
        <Typography
          color='var(--theme-color)'
          sx={{ cursor: 'pointer' }}
          onClick={() => {
            clearAll();
          }}
        >
          {t('Clear All')}
        </Typography>

        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          variant={BUTTON_VARIANT_TYPE.CONTAINED}
          text={t('Filter')}
          width={66}
          onClick={() => {
            formik.handleSubmit(), popupState.close();
          }}
        />
      </Box>
    </Box>
  );
};

export default EmotioFilterComponent;
