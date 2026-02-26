// Libraries
import { useState, useMemo, Fragment } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _toNumber from 'lodash/toNumber';
import _keys from 'lodash/keys';
import _sortBy from 'lodash/sortBy';
import _head from 'lodash/head';
import _isEmpty from 'lodash/isEmpty';
import _entries from 'lodash/entries';

// Common Components
import HTMLText from '@/components/HTMLText';
import DynamicTabs from '@/components/Tabs/dynamicTabs';
import Input from '../inputComponent';

// Utils
import { EMPTY_FIELD, NULL } from '@common/constants/defaults';
import { convertToReadableFormat } from '@common/helpers/defaults';

const parseFirstId = (type: string) => type.match(/_(\d+)/)?.[1];
const parseLastId = (type: string) => type.match(/_(\d+)$/)?.[1];

const Quizzes = ({ data, formik }: any) => {
  const {
    defaultTypes,
    quizDetails,
    sections,
    sectionKeys,
    sectionTabsList,
    questions,
    questionKeys,
    questionTabsList,
    multipleChoiceOptions,
    multipleResponseOptions,
    multipleDropDownOptions,
    fillInTheBlanksOptions,
    dragAndDropOptions,
    multipleQuestionOptions,
  } = useMemo(() => {
    let defaultTypes: any = [];
    let quizData: any = [];
    let sectionData: any = {};
    let questionData: any = {};
    let multipleChoiceOptionData: any = {};
    let multipleResponseOptionData: any = {};
    let multipleDropDownOptionsData: any = {};
    let fillInTheBlanksOptionsData: any = {};
    let dragAndDropOptionsData: any = {};
    let multipleQuestionOptionsData: any = {};

    data.forEach((item: any) => {
      if (item.type.startsWith('quiz_')) {
        quizData.push(item);
      } else if (item.type.startsWith('section_')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (sectionData[tabId] ??= { options: [] }).options.push(item);
      } else if (item.type.startsWith('question_')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (questionData[tabId] ??= { questions: [] }).questions.push(item);
      } else if (item.type.startsWith('multiplechoice_option')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (multipleChoiceOptionData[tabId] ??= { options: [] }).options.push(
          item
        );
      } else if (item.type.startsWith('multipleresponse_option')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (multipleResponseOptionData[tabId] ??= { options: [] }).options.push(
          item
        );
      } else if (item.type.startsWith('matchingdropdown_option')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (multipleDropDownOptionsData[tabId] ??= { options: [] }).options.push(
          item
        );
      } else if (item.type.startsWith('multiple_question')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (multipleQuestionOptionsData[tabId] ??= { options: [] }).options.push(
          item
        );
      } else if (item.type.startsWith('dragdrop_')) {
        const tabId = parseFirstId(item.type);
        const subId = parseLastId(item.type);
        if (!tabId || !subId) return;
        dragAndDropOptionsData[tabId] ??= {};
        dragAndDropOptionsData[tabId][subId] ??= {
          question: NULL,
          answer: NULL,
        };
        if (item.type.includes('question')) {
          dragAndDropOptionsData[tabId][subId].question = item;
        } else if (item.type.includes('answer')) {
          dragAndDropOptionsData[tabId][subId].answer = item;
        }
      } else if (item.type.startsWith('fillup_option')) {
        const tabId = parseFirstId(item.type);
        if (!tabId) return;
        (fillInTheBlanksOptionsData[tabId] ??= { options: [] }).options.push(
          item
        );
      } else {
        defaultTypes.push(item);
      }
    });

    const sectionKeys = _sortBy(_keys(sectionData), _toNumber);
    const sectionTabsList = _map(sectionKeys, (value: any, index: number) => ({
      value: _toNumber(value),
      label: `Section ${index + 1}`,
    }));

    const questionKeys = _sortBy(_keys(questionData), _toNumber);
    const questionTabsList = _map(
      questionKeys,
      (value: any, index: number) => ({
        value: _toNumber(value),
        label: `Question ${index + 1}`,
      })
    );

    return {
      defaultTypes,
      quizDetails: quizData,
      sections: sectionData,
      sectionKeys,
      sectionTabsList,
      questions: questionData,
      questionKeys,
      questionTabsList,
      multipleChoiceOptions: multipleChoiceOptionData,
      multipleResponseOptions: multipleResponseOptionData,
      multipleDropDownOptions: multipleDropDownOptionsData,
      fillInTheBlanksOptions: fillInTheBlanksOptionsData,
      dragAndDropOptions: dragAndDropOptionsData,
      multipleQuestionOptions: multipleQuestionOptionsData,
    };
  }, [data]);

  const [activeSectionTab, setActiveSectionTab] = useState(
    sectionKeys.length > 0 ? _toNumber(_head(sectionKeys)) : 0
  );

  const [activeQuestionTab, setActiveQuestionTab] = useState(
    questionKeys.length > 0 ? _toNumber(_head(questionKeys)) : 0
  );

  return (
    <Fragment>
      {!_isEmpty(defaultTypes) &&
        _map(defaultTypes, (item: any, index: number) => (
          <TableRow key={index}>
            <TableCell>{convertToReadableFormat(item?.type)}</TableCell>
            <TableCell>
              {item?.english ? <HTMLText text={item?.english} /> : EMPTY_FIELD}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={item?.type} />
            </TableCell>
          </TableRow>
        ))}
      {_map(quizDetails, (quiz: any, index: number) => (
        <TableRow key={index}>
          <TableCell>{convertToReadableFormat(quiz?.type)}</TableCell>
          <TableCell>
            {quiz?.english ? <HTMLText text={quiz?.english} /> : EMPTY_FIELD}
          </TableCell>
          <TableCell>
            <Input formik={formik} type={quiz?.type} />
          </TableCell>
        </TableRow>
      ))}
      {!_isEmpty(sectionTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={sectionTabsList}
              activeTab={activeSectionTab}
              handleTabChange={setActiveSectionTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(
        sections[activeSectionTab]?.options,
        (section: any, index: number) => (
          <TableRow key={index}>
            <TableCell>{convertToReadableFormat(section?.type)}</TableCell>
            <TableCell>
              {section?.english ? (
                <HTMLText text={section?.english} />
              ) : (
                EMPTY_FIELD
              )}
            </TableCell>
            <TableCell>
              <Input formik={formik} type={section?.type} />
            </TableCell>
          </TableRow>
        )
      )}
      {!_isEmpty(questionTabsList) && (
        <TableRow>
          <TableCell colSpan={3}>
            <DynamicTabs
              list={questionTabsList}
              activeTab={activeQuestionTab}
              handleTabChange={setActiveQuestionTab}
            />
          </TableCell>
        </TableRow>
      )}
      {_map(
        questions[activeQuestionTab]?.questions,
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
      {!_isEmpty(multipleChoiceOptions[activeQuestionTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Multiple Choice Option :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            multipleChoiceOptions[activeQuestionTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Option {index + 1}</TableCell>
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
      {!_isEmpty(multipleResponseOptions[activeQuestionTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Multiple Response Option :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            multipleResponseOptions[activeQuestionTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Choice {index + 1}</TableCell>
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
      {!_isEmpty(multipleDropDownOptions[activeQuestionTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Matching Drop Down :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            multipleDropDownOptions[activeQuestionTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Option Name</TableCell>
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
      {!_isEmpty(fillInTheBlanksOptions[activeQuestionTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Fill In The Blanks :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            fillInTheBlanksOptions[activeQuestionTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Blank Option</TableCell>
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
      {!_isEmpty(multipleQuestionOptions[activeQuestionTab]?.options) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Multiple Question :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            multipleQuestionOptions[activeQuestionTab]?.options,
            (option: any, index: number) => (
              <TableRow key={index}>
                <TableCell>Question Name</TableCell>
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
      {!_isEmpty(dragAndDropOptions[activeQuestionTab]) && (
        <Fragment>
          <TableRow>
            <TableCell colSpan={3}>
              <Typography variant='h2'>Drag & Drop :-</Typography>
            </TableCell>
          </TableRow>
          {_map(
            _entries(dragAndDropOptions[activeQuestionTab]),
            ([key, option]: any, index) => {
              return (
                <Fragment key={index}>
                  <TableRow>
                    <TableCell>Question {index + 1}</TableCell>
                    <TableCell>
                      {option?.question?.english ? (
                        <HTMLText text={option?.question?.english} />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                    <TableCell>
                      <Input formik={formik} type={option?.question?.type} />
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Answer {index + 1}</TableCell>
                    <TableCell>
                      {option?.answer?.english ? (
                        <HTMLText text={option?.answer?.english} />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                    <TableCell>
                      <Input formik={formik} type={option?.answer?.type} />
                    </TableCell>
                  </TableRow>
                </Fragment>
              );
            }
          )}
        </Fragment>
      )}
    </Fragment>
  );
};

export default Quizzes;
