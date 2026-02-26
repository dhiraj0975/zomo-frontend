// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';

// Common Components
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from './inputComponentWithType';

// Utils
import { EMPTY_STRING } from '@common/constants/defaults';

const AssessmentTextTable = ({ data, formik }: any) => {
  const { groupedData, questionKeys, tabsList } = useMemo(() => {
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
    const tabs = keys.map((val, index) => ({
      value: Number(val),
      label: listName[index] || val,
    }));

    return { groupedData: grouped, questionKeys: keys, tabsList: tabs };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    questionKeys.length > 0 ? Number(questionKeys[0]) : 0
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
            list={tabsList}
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
                  <TableCell>{item?.english}</TableCell>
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

export default AssessmentTextTable;
