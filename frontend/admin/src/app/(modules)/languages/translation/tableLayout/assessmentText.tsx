// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _head from 'lodash/head';
import _slice from 'lodash/slice';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_STRING, EMPTY_FIELD } from '@common/constants/defaults';

const AssessmentText = ({ data, formik }: any) => {
  const { groupedData, keys, tabsList } = useMemo(() => {
    const grouped: Record<string, any> = {};

    data.forEach((item: any) => {
      const match = item.type.match(/_(\d+)_\d+$/);
      if (!match) return;

      const qNum = match[1];
      grouped[qNum] ??= {
        low: EMPTY_STRING,
        mod: EMPTY_STRING,
        high: EMPTY_STRING,
        learn: EMPTY_STRING,
      };

      if (item.type.includes('low_risk')) grouped[qNum].low = item;
      else if (item.type.includes('mod_risk')) grouped[qNum].mod = item;
      else if (item.type.includes('high_risk')) grouped[qNum].high = item;
      else if (item.type.includes('learn_more')) grouped[qNum].learn = item;
    });

    const keys = Object.keys(grouped).sort((a, b) => +a - +b);

    const listName = [
      'Current Health',
      'Prevention',
      'Nutrition',
      'Exercise',
      'Emotional Health',
    ];
    const tabs = _map(keys, (val: any, index: number) => ({
      value: Number(val),
      label: listName[index] || val,
    }));

    return { groupedData: grouped, keys: keys, tabsList: tabs };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    keys.length > 0 ? _toNumber(_head(keys)) : 0
  );

  const riskConfig = [
    { key: 'low', label: 'Low Risk' },
    { key: 'mod', label: 'Moderate Risk' },
    { key: 'high', label: 'High Risk' },
    { key: 'learn', label: 'Learn More' },
  ];

  return (
    <Fragment>
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={_slice(tabsList, 0, 5)}
            activeTab={activeTab}
            handleTabChange={setActiveTab}
          />
        </TableCell>
      </TableRow>
      {activeTab && groupedData[activeTab] && (
        <Fragment>
          {_map(riskConfig, ({ key, label }: any) => {
            const item = groupedData[activeTab][key];
            return (
              item && (
                <TableRow key={key}>
                  <TableCell>{label}</TableCell>
                  <TableCell>
                    {item?.english ? (
                      <HTMLText text={item?.english} />
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                  <TableCell>
                    <Input formik={formik} type={item?.type} />
                  </TableCell>
                </TableRow>
              )
            );
          })}
        </Fragment>
      )}
    </Fragment>
  );
};

export default AssessmentText;
