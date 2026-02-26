// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _entries from 'lodash/entries';

// Common Components
import HTMLText from '@/components/HTMLText';
import Tabs from '@/components/Tabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD } from '@common/constants/defaults';
import { convertToReadableFormat } from '@common/helpers/defaults';

const parseFirstId = (type: string) => type.match(/_(\d+)/)?.[1];

const MyPlan = ({ data, formik }: any) => {
  const { planDetails, blocksActivities } = useMemo(() => {
    let planData: any = [];
    let blocksActivitiesData: any = {};

    data.forEach((item: any) => {
      if (item.type.startsWith('plan_')) {
        planData.push(item);
      } else if (
        item.type.startsWith('block_') ||
        item.type.startsWith('activity_') ||
        item.type.startsWith('button_text') ||
        item.type.startsWith('upload_text')
      ) {
        const planId = parseFirstId(item.type);
        if (!planId) return;
        blocksActivitiesData[planId] ??= { blocks: [], activities: [] };
        if (
          item.type.startsWith('activity_') ||
          item.type.startsWith('button_text') ||
          item.type.startsWith('upload_text')
        ) {
          blocksActivitiesData[planId].activities.push(item);
        } else {
          blocksActivitiesData[planId].blocks.push(item);
        }
      }
    });

    return {
      planDetails: planData,
      blocksActivities: blocksActivitiesData,
    };
  }, [data]);

  const [activeTabs, setActiveTabs] = useState<Record<string, number>>({});

  const handleTabChange = (planId: string, tabIndex: number) => {
    setActiveTabs((prev) => ({ ...prev, [planId]: tabIndex }));
  };

  const renderRows = (items: any) =>
    _map(items, (item, idx) => (
      <TableRow key={idx}>
        <TableCell>{convertToReadableFormat(item?.type)}</TableCell>
        <TableCell>
          {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
        </TableCell>
        <TableCell>
          <Input formik={formik} type={item?.type} />
        </TableCell>
      </TableRow>
    ));

  return (
    <Fragment>
      {_map(planDetails, (plan: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{convertToReadableFormat(plan?.type)}</TableCell>
          <TableCell>
            {plan?.english ? <HTMLText text={plan?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={plan?.type} />
          </TableCell>
        </TableRow>
      ))}
      {_map(_entries(blocksActivities), ([planId, item]: any) => {
        const activeTab = activeTabs[planId] ?? 0;
        return (
          _size(item?.blocks) > 0 && (
            <Fragment key={planId}>
              <TableRow>
                <TableCell colSpan={3}>
                  <Tabs
                    list={['Blocks', 'Activities']}
                    activeTab={activeTab}
                    handleTabChange={(tabIndex) =>
                      handleTabChange(planId, tabIndex)
                    }
                  />
                </TableCell>
              </TableRow>
              {activeTab === 0
                ? renderRows(item?.blocks)
                : renderRows(item?.activities)}
            </Fragment>
          )
        );
      })}
    </Fragment>
  );
};

export default MyPlan;
