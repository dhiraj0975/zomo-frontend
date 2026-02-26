// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';

// Common Components
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from './inputComponentWithType';

const BiometricsTextTable = ({ data, formik }: any) => {
  const { groupedData, questionKeys, tabsList } = useMemo(() => {
    const grouped: Record<string, any> = {};

    data.forEach((item: any) => {
      const match = item.type.match(/_(\d+)$/);
      if (!match) return;
      const qNum = match[1];

      grouped[qNum] ??= {};

      const type = item.type.toLowerCase();
      if (type.includes('lowrisk')) grouped[qNum].low = item;
      else if (type.includes('moderaterisk')) grouped[qNum].moderate = item;
      else if (type.includes('highrisk')) grouped[qNum].high = item;
      else if (type.includes('prediabetes')) grouped[qNum].prediabetes = item;
      else if (type.includes('learnmore')) grouped[qNum].learn = item;
    });

    const keys = Object.keys(grouped).sort((a, b) => +a - +b);

    const tabs = keys.map((q) => {
      const item = data.find((d: any) => d.type.endsWith(`_${q}`));
      const label = item ? item.type.split('_')[0] : `${q}`;
      return { value: +q, label };
    });

    return { groupedData: grouped, questionKeys: keys, tabsList: tabs };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    questionKeys.length > 0 ? Number(questionKeys[0]) : 0
  );

  const riskConfig = [
    { key: 'low', label: 'Low Risk' },
    { key: 'moderate', label: 'Moderate Risk' },
    { key: 'high', label: 'High Risk' },
    { key: 'prediabetes', label: 'Pre-diabetes' },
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
          {_map(riskConfig, ({ key, label }) => {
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

export default BiometricsTextTable;
