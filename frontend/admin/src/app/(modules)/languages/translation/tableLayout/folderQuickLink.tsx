// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';
import _isEmpty from 'lodash/isEmpty';
import _pickBy from 'lodash/pickBy';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD } from '@common/constants/defaults';

const FolderQuickLink = ({ data, formik }: any) => {
  const {
    folderMap,
    folderKeys,
    folderTabsList,
    quickLinkKeys,
    quickLinkTabsList,
  } = useMemo(() => {
    const map: Record<
      string,
      { folder?: any; quickLinks: { title?: any; description?: any }[] }
    > = {};

    data.forEach((item: any) => {
      const match = item.type.match(/_(\d+)/);
      if (!match) return;

      const id = match[1];
      map[id] ??= { quickLinks: [] };

      if (item.type.startsWith('folder_name')) {
        map[id].folder = item;
      } else if (item.type.startsWith('title')) {
        map[id].quickLinks.push({ title: item });
      } else if (item.type.startsWith('description')) {
        const quicklink = map[id].quickLinks.find((q) => !q.description);
        if (quicklink) quicklink.description = item;
        else map[id].quickLinks.push({ description: item });
      }
    });

    const fKeys = _sortBy(
      _keys(_pickBy(map, (folder) => !_isEmpty(folder.folder))),
      _toNumber
    );
    const fTabs = _map(fKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Folder ${index + 1}`,
    }));

    const qKeys = _sortBy(
      _keys(_pickBy(map, (link) => !_isEmpty(link.quickLinks))),
      _toNumber
    );
    const qTabs = _map(qKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Quick Link ${index + 1}`,
    }));

    return {
      folderMap: map,
      folderKeys: fKeys,
      folderTabsList: fTabs,
      quickLinkKeys: qKeys,
      quickLinkTabsList: qTabs,
    };
  }, [data]);

  const [activeFolderTab, setActiveFolderTab] = useState(
    folderKeys.length > 0 ? _toNumber(_head(folderKeys)) : 0
  );

  const [activeQuickLinkTab, setActiveQuickLinkTab] = useState(
    quickLinkKeys.length > 0 ? _toNumber(_head(quickLinkKeys)) : 0
  );

  return (
    <Fragment>
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={folderTabsList}
            activeTab={activeFolderTab}
            handleTabChange={setActiveFolderTab}
          />
        </TableCell>
      </TableRow>
      {folderMap[activeFolderTab]?.folder && (
        <TableRow>
          <TableCell>Folder Name</TableCell>
          <TableCell>
            {folderMap[activeFolderTab]?.folder?.english ? (
              <HTMLText text={folderMap[activeFolderTab]?.folder?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input
              formik={formik}
              type={folderMap[activeFolderTab]?.folder?.type}
            />
          </TableCell>
        </TableRow>
      )}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={quickLinkTabsList}
            activeTab={activeQuickLinkTab}
            handleTabChange={setActiveQuickLinkTab}
          />
        </TableCell>
      </TableRow>
      {_map(
        folderMap[activeQuickLinkTab]?.quickLinks,
        (link: any, index: number) => (
          <Fragment key={index}>
            {link?.title && (
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>
                  {link?.title?.english ? (
                    <HTMLText text={link?.title?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={link?.title?.type} />
                </TableCell>
              </TableRow>
            )}
            {link?.description && (
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell>
                  {link?.description?.english ? (
                    <HTMLText text={link?.description?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={link?.description?.type} />
                </TableCell>
              </TableRow>
            )}
          </Fragment>
        )
      )}
    </Fragment>
  );
};

export default FolderQuickLink;
