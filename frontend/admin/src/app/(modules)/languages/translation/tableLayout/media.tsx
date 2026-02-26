// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _toNumber from 'lodash/toNumber';
import _map from 'lodash/map';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';

const Media = ({ data, formik }: any) => {
  const { mediaDetails, postMap, keys, tabsList } = useMemo(() => {
    const map: Record<
      string,
      { title?: any; linktitle?: any; shortdesc?: any; moredesc?: any }
    > = {};
    let mediaData: any = NULL;

    data.forEach((item: any) => {
      if (item.type.startsWith('category_title')) {
        mediaData = item;
        return;
      }

      const match = item.type.match(/_(\d+)_(\d+)$/);
      if (!match) return;

      const postId = match[2];
      map[postId] ??= {};

      if (item.type.startsWith('post_title')) {
        map[postId].title = item;
      }
      if (item.type.startsWith('post_linktitle')) {
        map[postId].linktitle = item;
      } else if (item.type.startsWith('post_shortdesc')) {
        map[postId].shortdesc = item;
      } else if (item.type.startsWith('post_moredesc')) {
        map[postId].moredesc = item;
      }
    });

    const keys = _sortBy(_keys(map), _toNumber);
    const tabs = _map(keys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Post ${index + 1}`,
    }));

    return {
      mediaDetails: mediaData,
      postMap: map,
      keys: keys,
      tabsList: tabs,
    };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    keys.length > 0 ? _toNumber(_head(keys)) : 0
  );

  return (
    <Fragment>
      {mediaDetails && (
        <TableRow>
          <TableCell>mediaDetails</TableCell>
          <TableCell>
            {mediaDetails?.english ? (
              <HTMLText text={mediaDetails?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={mediaDetails?.type} />
          </TableCell>
        </TableRow>
      )}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={setActiveTab}
          />
        </TableCell>
      </TableRow>
      {postMap[activeTab]?.title && (
        <TableRow>
          <TableCell>Title</TableCell>
          <TableCell>
            {postMap[activeTab]?.title?.english ? (
              <HTMLText text={postMap[activeTab]?.title?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={postMap[activeTab]?.title?.type} />
          </TableCell>
        </TableRow>
      )}
      {postMap[activeTab]?.linktitle && (
        <TableRow>
          <TableCell>Link Title</TableCell>
          <TableCell>
            {postMap[activeTab]?.linktitle?.english ? (
              <HTMLText text={postMap[activeTab]?.linktitle?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={postMap[activeTab]?.linktitle?.type} />
          </TableCell>
        </TableRow>
      )}
      {postMap[activeTab]?.shortdesc && (
        <TableRow>
          <TableCell>Short Description</TableCell>
          <TableCell>
            {postMap[activeTab]?.shortdesc?.english ? (
              <HTMLText text={postMap[activeTab]?.shortdesc?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={postMap[activeTab]?.shortdesc?.type} />
          </TableCell>
        </TableRow>
      )}
      {postMap[activeTab]?.moredesc && (
        <TableRow>
          <TableCell>More Description</TableCell>
          <TableCell>
            {postMap[activeTab]?.moredesc?.english ? (
              <HTMLText text={postMap[activeTab]?.moredesc?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={postMap[activeTab]?.moredesc?.type} />
          </TableCell>
        </TableRow>
      )}
    </Fragment>
  );
};

export default Media;
