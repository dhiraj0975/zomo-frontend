// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD } from '@common/constants/defaults';
import { convertToReadableFormat } from '@common/helpers/defaults';

const Campaigns = ({ data, formik }: any) => {
  const { campaignDetails, groupedData, tabsList } = useMemo(() => {
    const grouped: Record<string, { options: any }> = {
      reward: { options: [] },
      activity: { options: [] },
      cash: { options: [] },
    };
    let campaignData: any = [];

    data.forEach((item: any) => {
      if (item.type.startsWith('campaign')) {
        campaignData.push(item);
      } else if (item.type.startsWith('reward')) {
        grouped['reward']?.options.push(item);
      } else if (item.type.startsWith('activity')) {
        grouped['activity']?.options.push(item);
      } else if (item.type.startsWith('cash')) {
        grouped['cash']?.options.push(item);
      }
    });

    const tabsList = Object.keys(grouped).map((key) => ({
      value: key,
      label: key.charAt(0).toUpperCase() + key.slice(1),
    }));

    return {
      campaignDetails: campaignData,
      groupedData: grouped,
      tabsList,
    };
  }, [data]);

  const [activeTab, setActiveTab] = useState<string>('reward');

  return (
    <Fragment>
      {_map(campaignDetails, (campaign: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{convertToReadableFormat(campaign?.type)}</TableCell>
          <TableCell>
            {campaign?.english ? (
              <HTMLText text={campaign?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={campaign?.type} />
          </TableCell>
        </TableRow>
      ))}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={(value: string) => setActiveTab(value)}
          />
        </TableCell>
      </TableRow>
      {activeTab && groupedData[activeTab] && (
        <Fragment>
          {_map(
            groupedData[activeTab]?.options,
            (question: any, index: number) => (
              <TableRow key={index}>
                <TableCell>{convertToReadableFormat(question?.type)}</TableCell>
                <TableCell>
                  {question?.english ? (
                    <HTMLText text={question?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={question?.type} />
                </TableCell>
              </TableRow>
            )
          )}
        </Fragment>
      )}
    </Fragment>
  );
};

export default Campaigns;
