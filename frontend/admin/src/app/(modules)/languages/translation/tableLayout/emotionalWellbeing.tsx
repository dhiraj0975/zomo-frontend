// Libraries
import { useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _toNumber from 'lodash/toNumber';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _entries from 'lodash/entries';

// Common Components
import SelectBox from '@/components/SelectBox';
import HTMLText from '@/components/HTMLText';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';
import { useServerToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const EmotionalWellbeing = ({
  data,
  formik,
  listingState,
  updateListingState,
}: any) => {
  const { getListQuery } = useApiQueries();

  const serverErrorToast = useServerToast();

  const {
    listingsLoading,
    categoriesList,
    selectedCategory,
    categoryDetails,
    postsList,
    selectedPost,
    postDetails,
  } = listingState;

  const { category } = useMemo(() => {
    let categoryData: any = NULL;

    data.forEach((item: any) => {
      if (item.type.startsWith('category_title')) {
        categoryData = item;
        return;
      }
    });

    return {
      category: categoryData,
    };
  }, [data]);

  const getCategoriesList = async () => {
    updateListingState('listingsLoading', 'categories');
    try {
      const response: any = await getListQuery(
        '/emotional-wellbeing/post/list',
        {
          cat_id: formik?.values?.emotionalWellbeing?.id,
          org_id: formik?.values?.organization?.id,
        }
      );
      if (response?.data?.success) {
        updateListingState('categoriesList', response?.data?.data);
        return updateListingState('listingsLoading', false);
      }
      updateListingState('listingsLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListingState('listingsLoading', false);
      return serverErrorToast(error);
    }
  };

  const getPostsList = async (searchValue: string) => {
    if (!searchValue) return;
    updateListingState('listingsLoading', 'posts');
    try {
      const response: any = await getListQuery(
        '/emotional-wellbeing/post/post-list',
        {
          cat_id: formik?.values?.emotionalWellbeing?.id,
          org_id: formik?.values?.organization?.id,
          search_str: searchValue,
        }
      );
      if (response?.data?.success) {
        updateListingState('postsList', response?.data?.data);
        return updateListingState('listingsLoading', false);
      }
      updateListingState('listingsLoading', false);
      serverErrorToast(response);
    } catch (error) {
      updateListingState('listingsLoading', false);
      return serverErrorToast(error);
    }
  };

  const postTitles = ['Title', 'Short Description', 'Long Description'];

  return (
    <Fragment>
      {category && (
        <TableRow>
          <TableCell>Category</TableCell>
          <TableCell>
            {category?.english ? (
              <HTMLText text={category?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={category?.type} />
          </TableCell>
        </TableRow>
      )}
      <TableRow>
        <TableCell colSpan={3}>
          <SelectBox
            list={categoriesList}
            label='Category'
            placeHolder='-Select Category-'
            value={selectedCategory}
            onDropdownOpen={getCategoriesList}
            onChange={(value: any) => {
              const generateKey = `${value?.maincollection?.replace(
                /[^a-zA-Z0-9]/g,
                ''
              )}_${formik?.values?.organization?.id}_${
                formik?.values?.emotionalWellbeing?.id
              }`;
              updateListingState('selectedCategory', value);
              updateListingState(
                'categoryDetails',
                _find(data, { type: generateKey }) || NULL
              );
            }}
            valueKey='maincollection'
            optionKey='maincollection'
            loading={listingsLoading === 'categories'}
            width={280}
          />
        </TableCell>
      </TableRow>
      {selectedCategory && categoryDetails && (
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>
            {categoryDetails?.english ? (
              <HTMLText text={categoryDetails?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={categoryDetails?.type} />
          </TableCell>
        </TableRow>
      )}
      <TableRow>
        <TableCell colSpan={3}>
          <SelectBox
            list={postsList}
            label='Post'
            placeHolder='Search for a posts...'
            value={selectedPost}
            inputOnChange={(value: string) => getPostsList(value)}
            onChange={(value: any) => {
              const generateTitleKey = `post_title_${formik?.values?.emotionalWellbeing?.id}_${value?.id}_${formik?.values?.organization?.id}`;
              const generateLinkTitleKey = `post_linktitle_${formik?.values?.emotionalWellbeing?.id}_${value?.id}_${formik?.values?.organization?.id}`;
              const generateShortDescriptionKey = `post_shortdesc_${formik?.values?.emotionalWellbeing?.id}_${value?.id}_${formik?.values?.organization?.id}`;
              const generateLongDescriptionKey = `post_moredesc_${formik?.values?.emotionalWellbeing?.id}_${value?.id}_${formik?.values?.organization?.id}`;
              const title = _find(data, { type: generateTitleKey }) || NULL;
              const linkTitle =
                _find(data, { type: generateLinkTitleKey }) || NULL;
              const shortDescription =
                _find(data, { type: generateShortDescriptionKey }) || NULL;
              const longDescription =
                _find(data, { type: generateLongDescriptionKey }) || NULL;
              updateListingState('selectedPost', value);
              updateListingState('postDetails', {
                title,
                linkTitle,
                shortDescription,
                longDescription,
              });
            }}
            optionKey='title'
            loading={listingsLoading === 'posts'}
            width={280}
            reFetchSearchList
          />
        </TableCell>
      </TableRow>
      {selectedPost &&
        postDetails &&
        _map(
          _entries(postDetails || {}),
          ([key, value]: any, index: number) =>
            value && (
              <TableRow key={key}>
                <TableCell>{postTitles[index]}</TableCell>
                <TableCell>
                  {value?.english ? (
                    <HTMLText text={value?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={value?.type} />
                </TableCell>
              </TableRow>
            )
        )}
    </Fragment>
  );
};

export default EmotionalWellbeing;
