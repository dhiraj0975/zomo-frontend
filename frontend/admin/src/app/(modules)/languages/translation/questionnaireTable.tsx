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
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from './inputComponentWithType';

const QuestionnaireTable = ({ data, formik }: any) => {
  const { questionMap, questionKeys, tabsList, category } = useMemo(() => {
    const map: Record<string, { question?: any; options: any[] }> = {};
    let categoryData: any = null;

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
        map[qNum].question = item;
      } else if (item.type.startsWith('option_title')) {
        map[qNum].options.push(item);
      }
    });

    const keys = _sortBy(_keys(map), _toNumber);
    const tabs = keys.map((value, index) => ({
      value: _toNumber(value),
      label: `Question ${index + 1}`,
    }));

    return {
      questionMap: map,
      questionKeys: keys,
      tabsList: tabs,
      category: categoryData,
    };
  }, [data]);

  const [activeTab, setActiveTab] = useState(
    questionKeys.length > 0 ? _toNumber(_head(questionKeys)) : 0
  );

  return (
    <Fragment>
      {category && (
        <TableRow>
          <TableCell>Question Category</TableCell>
          <TableCell>{category?.english}</TableCell>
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
      {questionMap[activeTab]?.question && (
        <TableRow>
          <TableCell>Question Title</TableCell>
          <TableCell>{questionMap[activeTab]?.question?.english}</TableCell>
          <TableCell>
            <Input
              formik={formik}
              type={questionMap[activeTab]?.question?.type}
            />
          </TableCell>
        </TableRow>
      )}
      {!_isEmpty(questionMap[activeTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Option Details:</Typography>
            </TableCell>
          </TableRow>
          {_map(
            questionMap[activeTab]?.options,
            (question: any, index: any) => (
              <TableRow key={index}>
                <TableCell>Option Title</TableCell>
                <TableCell>{question?.english}</TableCell>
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

export default QuestionnaireTable;
