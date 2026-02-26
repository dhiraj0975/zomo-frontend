import {
  Box,
  Divider,
  Grid,
  Skeleton,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _split from 'lodash/split';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';
import _toLower from 'lodash/toLower';
import { useSearchParams } from 'next/navigation';
import { useApiQueries } from '@/api';
import { useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import Button from '@/components/Button';
import SearchIcon from '@mui/icons-material/Search';
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';
import { useTranslation } from '@/contexts/LangContext';
import _isEmpty from 'lodash/isEmpty';
import { fetchMediaCategoryList } from '@/redux/slices/userSlices/fitnessVideoSlice';
import { RootState, useDispatch, useSelector } from '@/redux/store';

const TABS = [
  { id: '1', title: 'Categories' },
  { id: '2', title: 'Focus' },
  { id: '3', title: 'Equipment' },
];

const filterSkeleton = () => {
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
            width='70%'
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
            popupState.close();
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

const MediaFilterComponent = ({
  onApply,
  formik,
  popupState,
  handleCancel,
}: any) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { user } = useAuth();
  const { getListQuery } = useApiQueries();
  const tabsParams = useSearchParams();

  const [titleSelected, setTitleSelected] = useState('1');
  const [loading, setLoading] = useState(false);

  const {
    mediaCategoryList,
    mediaCategoryListLoading,
    mediaCategoryListError,
  } = useSelector((state: RootState) => state.fitnessVideoSlice);

  const [lists, setLists] = useState<any>({
    categories: [],
    focus: [],
    squipment: [],
  });

  const [originalLists, setOriginalLists] = useState<any>({
    categories: [],
    focus: [],
    squipment: [],
  });

  const serverErrorToast = useServerToast();

  useEffect(() => {
    const filteredCategories = _filter(
      lists.categories,
      (item) => item.isCheck
    );
    const filteredFocus = _filter(lists.focus, (item) => item.isCheck);
    const filteredEquipment = _filter(lists.squipment, (item) => item.isCheck);
    console.log({
      filteredCategories: filteredCategories,
      filteredFocus: filteredFocus,
      filteredEquipment: filteredEquipment,
    });
  }, [lists]);

  /** ---------------------------------------------------------
   *  Fetch & Format Data
   * --------------------------------------------------------- */

  const buildList = (data: any, selected: string[]) =>
    _map(Object.keys(data), (key) => ({
      key,
      name: data[key],
      isCheck: selected.includes(key) ? 1 : 0,
    }));

  const selectedCat = _map(_split(tabsParams.get('categories'), ','), String);
  const selectedFocus = _map(_split(tabsParams.get('focus'), ','), String);
  const selectedEquip = _map(_split(tabsParams.get('squipment'), ','), String);

  const fetchFilterData = async () => {
    setLoading(true);
    try {
      const res = await getListQuery('/media-fitness/category/list', {
        org_id: user?.org_id,
      });

      if (res?.data?.success === 1) {
        const { category, focus, equipment } = res.data.data;

        const formatted = {
          categories: buildList(category, selectedCat),
          focus: buildList(focus, selectedFocus),
          squipment: buildList(equipment, selectedEquip),
        };

        setLists(formatted);
        setOriginalLists(formatted);

        formik.setFieldValue(
          'categories',
          formatted.categories.filter((i) => i.isCheck)
        );
        formik.setFieldValue(
          'focus',
          formatted.focus.filter((i) => i.isCheck)
        );
        formik.setFieldValue(
          'squipment',
          formatted.squipment.filter((i) => i.isCheck)
        );
        dispatch(
          fetchMediaCategoryList(getListQuery, {
            org_id: user?.org_id,
          })
        );
      }
    } catch (err) {
      serverErrorToast(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      _isEmpty(mediaCategoryList) &&
      !mediaCategoryListLoading &&
      !mediaCategoryListError
    ) {
      fetchFilterData();
    } else if (!_isEmpty(mediaCategoryList)) {
      const { category, focus, equipment } = mediaCategoryList;

      const formatted = {
        categories: buildList(category, selectedCat),
        focus: buildList(focus, selectedFocus),
        squipment: buildList(equipment, selectedEquip),
      };
      setLists(formatted);
      setOriginalLists(formatted);
      formik.setFieldValue(
        'categories',
        formatted.categories.filter((i) => i.isCheck)
      );
      formik.setFieldValue(
        'focus',
        formatted.focus.filter((i) => i.isCheck)
      );
      formik.setFieldValue(
        'squipment',
        formatted.squipment.filter((i) => i.isCheck)
      );
    }
  }, [mediaCategoryList, mediaCategoryListLoading, mediaCategoryListError]);

  /** ---------------------------------------------------------
   *  Search Handler
   * --------------------------------------------------------- */
  const handleSearch = (e: any) => {
    const value = e.target.value.toLowerCase();
    formik.setFieldValue('searchStr', value);

    if (!value) {
      setLists(originalLists);
      return;
    }

    const filterKey =
      titleSelected === '1'
        ? 'categories'
        : titleSelected === '2'
        ? 'focus'
        : 'squipment';

    const filtered = _filter(originalLists?.[filterKey], (item) =>
      _includes(_toLower(item?.name || ''), _toLower(value || ''))
    );

    setLists((prev: any) => ({
      ...prev,
      [filterKey]: filtered,
    }));
  };

  /** ---------------------------------------------------------
   *  Tab Change
   * --------------------------------------------------------- */
  const handleTabChange = (id: string) => {
    setTitleSelected(id);
    formik.setFieldValue('search', '');
    setLists(originalLists);

    const rightListing = document.getElementById('right-listing');
    if (rightListing) rightListing.scrollTop = 0;
  };

  /** ---------------------------------------------------------
   *  Clear All
   * --------------------------------------------------------- */
  const clearAll = () => {
    // Reset formik values
    formik.setFieldValue('categories', []);
    formik.setFieldValue('focus', []);
    formik.setFieldValue('squipment', []);
    formik.setFieldValue('searchStr', '');

    // Reset all checkboxes to unchecked
    const resetList = (list: any[]) => list.map((i) => ({ ...i, isCheck: 0 }));

    const resetLists = {
      categories: resetList(originalLists.categories),
      focus: resetList(originalLists.focus),
      squipment: resetList(originalLists.squipment),
    };

    setLists(resetLists);
    setOriginalLists(resetLists);
    if (handleCancel) {
      handleCancel();
    }
  };

  const activeKey =
    titleSelected === '1'
      ? 'categories'
      : titleSelected === '2'
      ? 'focus'
      : 'squipment';

  return (
    <Box minWidth={{ xs: 300, sm: 500 }}>
      <Box
        sx={{
          display: 'flex',
          gap: { xs: 0.5, sm: 2 },
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        {/* LEFT TABS */}
        <Box sx={{ minWidth: 170 }}>
          {_map(TABS, (item) => (
            <Typography
              key={item?.id}
              onClick={() => handleTabChange(item?.id)}
              sx={{
                p: '0.75rem',
                marginBottom: '0.5rem',
                borderRadius: 1,
                cursor: 'pointer',
                background:
                  titleSelected === item?.id
                    ? 'var(--primary-button-back-opacity)'
                    : 'transparent',
                color:
                  titleSelected === item?.id
                    ? 'var(--theme-color)'
                    : 'var(--theme-opacity-color)',
              }}
            >
              {t(item?.title)}
            </Typography>
          ))}
        </Box>

        <Divider orientation='vertical' flexItem />

        {/* RIGHT SECTION */}
        <Box sx={{ flex: 1 }}>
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
              filterSkeleton()
            ) : !_isEmpty(lists[activeKey]) ? (
              <CheckBoxGroup
                name={activeKey}
                list={lists[activeKey]}
                fontSize='14px'
                fontWeight='400'
                onClick={(newList: any) => {
                  formik.setFieldValue(activeKey, newList);
                  setLists((prev: any) => ({
                    ...prev,
                    [activeKey]: newList,
                  }));
                }}
              />
            ) : (
              <Typography>{t('Categories Not Available')}</Typography>
            )}
          </Box>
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

export default MediaFilterComponent;
