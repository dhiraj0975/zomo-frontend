// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';

const Nutrition = ({ data, formik }: any) => {
  const { nutritionDetails, unitMap, keys, tabsList } = useMemo(() => {
    const map: Record<string, { options: any[] }> = {};
    let nutritionData: any = NULL;

    data.forEach((item: any) => {
      if (!item.type.match(/_(\d+)/)) {
        nutritionData = item;
        return;
      }

      const match = item.type.match(/_(\d+)/);
      if (!match) return;

      const qNum = match[1];
      map[qNum] ??= { options: [] };

      if (item.type.startsWith('foodunit')) {
        map[qNum].options.push(item);
      }
    });

    const keys = _sortBy(_keys(map), _toNumber);
    const tabs = _map(keys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Unit ${index + 1}`,
    }));

    return {
      nutritionDetails: nutritionData,
      unitMap: map,
      keys: keys,
      tabsList: tabs,
    };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    keys.length > 0 ? _toNumber(_head(keys)) : 0
  );

  return (
    <Fragment>
      {nutritionDetails && (
        <TableRow>
          <TableCell>{nutritionDetails?.type}</TableCell>
          <TableCell>
            {nutritionDetails?.english ? (
              <HTMLText text={nutritionDetails?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={nutritionDetails?.type} />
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
      {_map(unitMap[activeTab]?.options, (options: any, index: number) => (
        <TableRow key={index}>
          <TableCell>Unit Name</TableCell>
          <TableCell>
            {options?.english ? (
              <HTMLText text={options?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={options?.type} />
          </TableCell>
        </TableRow>
      ))}
    </Fragment>
  );
};

export default Nutrition;
