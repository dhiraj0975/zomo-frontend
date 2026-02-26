// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _toNumber from 'lodash/toNumber';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';

const Questionnaire = ({ data, formik }: any) => {
  const { category, questionMap, keys, tabsList } = useMemo(() => {
    const map: Record<string, { questions?: any; options: any[] }> = {};
    let categoryData: any = NULL;

    data.forEach((item: any) => {
      if (item.type.startsWith('quecategory')) {
        categoryData = item;
        return;
      }

      const match = item.type.match(/_(\d+)/);
      if (!match) return;

      const qNum = match[1];
      map[qNum] ??= { options: [] };

      if (item.type.startsWith('question_title')) {
        map[qNum].questions = item;
      } else if (item.type.startsWith('option_title')) {
        map[qNum].options.push(item);
      }
    });

    const keys = _sortBy(_keys(map), _toNumber);
    const tabs = _map(keys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Question ${index + 1}`,
    }));

    return {
      category: categoryData,
      questionMap: map,
      keys: keys,
      tabsList: tabs,
    };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    keys.length > 0 ? _toNumber(_head(keys)) : 0
  );

  return (
    <Fragment>
      {category && (
        <TableRow>
          <TableCell>Question Category</TableCell>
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
          <DynamicTabs
            list={tabsList}
            activeTab={activeTab}
            handleTabChange={setActiveTab}
          />
        </TableCell>
      </TableRow>
      {questionMap[activeTab]?.questions && (
        <TableRow>
          <TableCell>Question Title</TableCell>
          <TableCell>
            {questionMap[activeTab]?.questions?.english ? (
              <HTMLText text={questionMap[activeTab]?.questions?.english} />
            ) : (
              EMPTY_FIELD
            )}
          </TableCell>
          <TableCell>
            <Input
              formik={formik}
              type={questionMap[activeTab]?.questions?.type}
            />
          </TableCell>
        </TableRow>
      )}
      {!_isEmpty(questionMap[activeTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Option Details :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            questionMap[activeTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Option Title</TableCell>
                <TableCell>
                  {option?.english ? (
                    <HTMLText text={option?.english} />
                  ) : (
                    EMPTY_FIELD
                  )}
                </TableCell>
                <TableCell>
                  <Input formik={formik} type={option?.type} />
                </TableCell>
              </TableRow>
            )
          )}
        </Fragment>
      )}
    </Fragment>
  );
};

export default Questionnaire;
