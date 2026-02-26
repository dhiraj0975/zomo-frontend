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
import { EMPTY_FIELD } from '@common/constants/defaults';

const parseFirstId = (type: string) => type.match(/_(\d+)/)?.[1];
const parseLastId = (type: string) => type.match(/_(\d+)$/)?.[1];

const SurveyPopup = ({ data, formik }: any) => {
  const { covidDetails, questions, answers, questionKeys, questionTabs } =
    useMemo(() => {
      let covidData: any = [];
      let questionData: any = {};
      let answerData: any = {};

      data.forEach((item: any) => {
        if (
          item.type.startsWith('survey_popup') ||
          item.type.startsWith('pass_need') ||
          item.type.startsWith('fail_need')
        ) {
          covidData.push(item);
        } else if (item.type.startsWith('question_title')) {
          const tabId = parseLastId(item.type);
          if (!tabId) return;
          (questionData[tabId] ??= { options: [] }).options.push(item);
        } else if (item.type.startsWith('surveyoptions')) {
          const tabId = parseFirstId(item.type);
          if (!tabId) return;
          (answerData[tabId] ??= { options: [] }).options.push(item);
        }
      });

      const questionKeys = _sortBy(_keys(questionData), _toNumber);
      const questionTabsList = _map(
        questionKeys,
        (value: any, index: number) => ({
          value: _toNumber(value),
          label: `Question ${index + 1}`,
        })
      );

      return {
        covidDetails: covidData,
        questions: questionData,
        answers: answerData,
        questionKeys,
        questionTabs: questionTabsList,
      };
    }, [data]);

  const [questionTab, setQuestionTab] = useState(
    questionKeys.length > 0 ? _toNumber(_head(questionKeys)) : 0
  );

  const covidTitles = [
    'Title',
    'Description',
    'Additional Note',
    'Passed Pop-up Text',
    'Passed Pop-Up Description',
    'Failed Pop-up Text',
    'Failed Pop-Up Description',
  ];

  return (
    <Fragment>
      {_map(covidDetails, (covid: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{covidTitles[index]}</TableCell>
          <TableCell>
            {covid?.english ? <HTMLText text={covid?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={covid?.type} />
          </TableCell>
        </TableRow>
      ))}
      <TableRow>
        <TableCell colSpan={3}>
          <DynamicTabs
            list={questionTabs}
            activeTab={questionTab}
            handleTabChange={setQuestionTab}
          />
        </TableCell>
      </TableRow>
      {_map(questions[questionTab]?.options, (item: any, index: number) => (
        <Fragment>
          <TableRow key={index}>
            <TableCell>Question</TableCell>
            <TableCell>
              {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={item?.type} />
            </TableCell>
          </TableRow>
          {_map(answers[questionTab]?.options, (item: any, index: number) => (
            <Fragment>
              <TableRow key={index}>
                <TableCell>Answer {index + 1}</TableCell>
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
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Fragment>
  );
};

export default SurveyPopup;
