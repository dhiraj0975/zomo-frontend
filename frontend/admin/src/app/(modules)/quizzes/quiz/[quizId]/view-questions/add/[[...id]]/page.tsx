'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _get from 'lodash/get';
import _filter from 'lodash/filter';
import _forEach from 'lodash/forEach';
import _findIndex from 'lodash/findIndex';
import _join from 'lodash/join';
import _split from 'lodash/split';
import _includes from 'lodash/includes';

// Common Components
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import RadioButton from '@/components/RadioButton';
import CheckBox from '@/components/CheckBox';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import TextFormatter from '@/components/TextFormatter';
import File from '@/components/Input/file';
import UploadedFileView from '@/components/UploadedFileView';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import AnswerInputComponent from './answerInputComponent';
import OptionInputComponent from './optionInputComponent';
import MatchingQuestionInputComponent from './matchingQuestionInputComponent';
import MatchingAnswerInputComponent from './matchingAnswerInputComponent';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import { quizQuestionAdd } from '@/utils/breadcrumbList';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  EMPTY_ARRAY,
  SUPPORTED_IMAGE_EXTENSIONS,
  QUESTION_ERROR_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { questionTypeList, quizCheckList } from '@common/mocks/quiz';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setQuestionsListRefetch } from '@/redux/slices/questionsSlice';

// API
import { useApiQueries } from '@/api';

const StyledBox = styled(Box)`
  border: 1px solid var(--color-table-border);
  background-color: var(--color-white);
  border-radius: 6px;
  padding: 15px;
  margin-bottom: 15px;

  .question-type-list {
    background-color: var(--color-background-table);
    border-radius: 6px;
    padding: 15px;
    margin-bottom: 15px;

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

const AddQuestion = () => {
  const params = useParams<{ quizId: string; id: string[] }>();
  const quizId = params?.quizId ? parseInt(params.quizId) : NULL;
  const questionId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const editorRef: any = useRef(null);

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Questions',
    quizQuestionAdd(quizId, questionId ? 'Edit Question' : 'Add Question')
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [logoLoading, setLogoLoading] = useState(true);
  const [showSectionDropDown, setShowSectionDropDown] = useState(false);
  const [quizSectionsListLoading, setQuizSectionsListLoading] = useState(false);
  const [quizSectionsList, setQuizSectionsList] = useState(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    quizSection: NULL,
    questionType: NULL,
    question: EMPTY_STRING,
    answerDescription: EMPTY_STRING,
    trueFalseSelectAnswer: NULL,
    multipleQuestions: [
      {
        selectAnswer: EMPTY_STRING,
        trueFalseSelectAnswer: NULL,
      },
    ],
    selectNumbersOfOptions: 1,
    optionsList: [
      { isCheck: false, text: EMPTY_STRING, isShow: true },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
    ],
    selectNumbersOfResponses: 1,
    responsesList: [
      { isCheck: false, text: EMPTY_STRING, isShow: true },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
      { isCheck: false, text: EMPTY_STRING, isShow: false },
    ],
    matchingDropDowns: [
      {
        isCheck: false,
        option: EMPTY_STRING,
      },
    ],
    selectNumbersOfHotsPot: 1,
    hotsPotList: [
      { image: NULL, isShow: true },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
      { image: NULL, isShow: false },
    ],
    chooseTheCorrectBlock: { id: 1, title: 'Block 1' },
    blanksList: EMPTY_ARRAY,
    matchingDragDropList: [
      {
        question: EMPTY_STRING,
        answer: EMPTY_STRING,
      },
    ],
  });

  const getQuizSectionsList = async () => {
    setQuizSectionsListLoading(true);
    try {
      const response: any = await getListQuery('/quiz/section/list', {
        quiz_id: quizId,
      });
      if (response?.data?.success) {
        setQuizSectionsList(response?.data?.data);
        return setQuizSectionsListLoading(false);
      }
      setQuizSectionsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setQuizSectionsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getQuizDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/quizzes/get-one', {
        id: quizId,
        selected_org: 1,
      });
      if (response?.data?.success) {
        setShowSectionDropDown(
          response?.data?.data?.question_per_page === 2 ? true : false
        );
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultQuestionTypeData = (data: any) => {
    switch (data?.quiz_type) {
      case questionTypeList[1]?.id:
        formik.setFieldValue(
          'multipleQuestions',
          _map(data?.mq, (item: any) => ({
            id: item?.id,
            selectAnswer: item.question,
            trueFalseSelectAnswer:
              item.answer === 1
                ? quizCheckList.trueFalseSelectAnswer[0]
                : quizCheckList.trueFalseSelectAnswer[1],
          }))
        );
        return;
      case questionTypeList[2]?.id:
        formik.setFieldValue('selectNumbersOfOptions', _size(data?.mc));
        let list2 = _map(data?.mc, (item: any, index: number) => ({
          id: item?.id,
          text: item[`opt_${index + 1}`],
          isCheck: item?.quest_answer === index + 1 ? true : false,
          isShow: true,
        }));
        let emptyList2 = _map(Array(6 - _size(data?.mc)), () => {
          return {
            isCheck: false,
            text: EMPTY_STRING,
            isShow: false,
          };
        });
        formik.setFieldValue('optionsList', [...list2, ...emptyList2]);
        return;
      case questionTypeList[3]?.id:
        let answerList = _split(data?.mr?.[0]?.answers, ',');
        formik.setFieldValue('selectNumbersOfResponses', _size(data?.mr));
        let list3 = _map(data?.mr, (item: any, index: any) => ({
          id: item?.id,
          text: item[`choice_${index + 1}`],
          isCheck: _includes(answerList, `${index + 1}`) ? true : false,
          isShow: true,
        }));
        let emptyList3 = _map(Array(6 - _size(data?.mc)), () => {
          return {
            isCheck: false,
            text: EMPTY_STRING,
            isShow: false,
          };
        });
        formik.setFieldValue('responsesList', [...list3, ...emptyList3]);
        return;
      case questionTypeList[4]?.id:
        formik.setFieldValue(
          'matchingDropDowns',
          _map(data?.mdd, (item: any, index: number) => ({
            id: item?.id,
            option: item?.drop_options,
            isCheck: item?.right_answer === index + 1 ? true : false,
          }))
        );
        return;
      case questionTypeList[5]?.id:
        formik.setFieldValue('selectNumbersOfHotsPot', _size(data?.hp));
        formik.setFieldValue('chooseTheCorrectBlock', {
          id: data?.hp?.[0]?.correct_block,
          title: `Block ${data?.hp?.[0]?.correct_block}`,
        });
        let list5 = _map(data?.hp, (item: any, index: any) => ({
          id: item?.id,
          image: item[`image${index + 1}`]
            ? {
                file: NULL,
                uploadedFileView: `${item[`image${index + 1}`]}?${Date.now()}`,
              }
            : NULL,
          isShow: true,
        }));
        let emptyList5 = _map(Array(9 - _size(data?.hp)), () => {
          return {
            image: NULL,
            isShow: false,
          };
        });
        formik.setFieldValue('hotsPotList', [...list5, ...emptyList5]);
        return;
      case questionTypeList[6]?.id:
        formik.setFieldValue(
          'blanksList',
          _map(data?.fib, (item: any) => ({
            id: item?.id,
            answer: item?.blank_options,
          }))
        );
        return;
      case questionTypeList[7]?.id:
        formik.setFieldValue(
          'matchingDragDropList',
          _map(data?.qdd, (item: any) => ({
            id: item?.id,
            question: item?.question,
            answer: item?.answer,
          }))
        );
        return;
      default:
        formik.setFieldValue(
          'trueFalseSelectAnswer',
          data?.tf?.quest_answer === 1
            ? quizCheckList.trueFalseSelectAnswer[0]
            : quizCheckList.trueFalseSelectAnswer[1]
        );
        return;
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/quiz/details/get-one', {
        id: questionId,
        quiz_id: quizId,
      });
      if (response?.data?.success) {
        formik.setFieldValue(
          'quizSection',
          response?.data?.data?.section || NULL
        );
        formik.setFieldValue(
          'question',
          response?.data?.data?.quiz_question || EMPTY_STRING
        );
        formik.setFieldValue(
          'answerDescription',
          response?.data?.data?.answer_desc || EMPTY_STRING
        );
        formik.setFieldValue(
          'questionType',
          _find(questionTypeList, { id: response?.data?.data?.quiz_type }) ||
            NULL
        );
        setDefaultQuestionTypeData(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!quizId) {
      setLoading(true);
      return errorToast('Quiz id is required.');
    }
    if (questionId) setDefaultValue();
    getQuizDetails();
  }, []);

  const validationSchema = Yup.object().shape({
    quizSection: Yup.object().when('$condition', (condition, schema) =>
      showSectionDropDown
        ? schema.required('Quiz section is required.')
        : schema.notRequired()
    ),
    questionType: Yup.object().required('Question type is required.'),
    question: Yup.string().required('Question is required.'),
    answerDescription: Yup.string().required('Answer description is required.'),
    multipleQuestions: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[1]?.id
        ? Yup.array().of(
            Yup.object().shape({
              selectAnswer: Yup.string().required('Answer is required.'),
            })
          )
        : schema.notRequired()
    ),
    optionsList: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[2]?.id
        ? Yup.array().of(
            Yup.object().shape({
              text: Yup.string().when('isShow', (condition, schema) =>
                condition[0]
                  ? schema.required('Text is required.')
                  : schema.notRequired()
              ),
            })
          )
        : schema.notRequired()
    ),
    responsesList: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[3]?.id
        ? Yup.array().of(
            Yup.object().shape({
              text: Yup.string().when('isShow', (condition, schema) =>
                condition[0]
                  ? schema.required('Text is required.')
                  : schema.notRequired()
              ),
            })
          )
        : schema.notRequired()
    ),
    matchingDropDowns: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[4]?.id
        ? Yup.array().of(
            Yup.object().shape({
              option: Yup.string().required('Option is required.'),
            })
          )
        : schema.notRequired()
    ),
    hotsPotList: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[5]?.id
        ? Yup.array().of(
            Yup.object().shape({
              image: Yup.object().when('isShow', (condition, schema) =>
                condition[0]
                  ? schema.required('Image is required.')
                  : schema.notRequired()
              ),
            })
          )
        : schema.notRequired()
    ),
    blanksList: Yup.array().when('questionType', (condition, schema) =>
      condition[0]?.id === questionTypeList[6]?.id
        ? Yup.array().of(
            Yup.object().shape({
              answer: Yup.string().required('Answer is required.'),
            })
          )
        : schema.notRequired()
    ),
    matchingDragDropList: Yup.array().when(
      'questionType',
      (condition, schema) =>
        condition[0]?.id === questionTypeList[7]?.id
          ? Yup.array().of(
              Yup.object().shape({
                question: Yup.string().required('Question is required.'),
                answer: Yup.string().required('Answer is required.'),
              })
            )
          : schema.notRequired()
    ),
  });

  const saveQuestionTypeData = (data: any, values: any) => {
    switch (values?.questionType?.id) {
      case questionTypeList[1]?.id:
        let answerList = _find(
          values?.multipleQuestions,
          (item) => !item.trueFalseSelectAnswer
        );
        if (answerList) return false;
        data.append(
          'MultipleQuestion',
          JSON.stringify(
            _map(values?.multipleQuestions, (item: any) => ({
              id: item.id || UNDEFINED,
              question: item.selectAnswer,
              answer: item.trueFalseSelectAnswer?.value,
            }))
          )
        );
        return true;
      case questionTypeList[2]?.id:
        let options: any = {};
        let indexOfTrueCheck = _findIndex(
          values?.optionsList,
          (item: any) => item?.isShow && item?.isCheck
        );
        if (indexOfTrueCheck === -1) return false;
        _forEach(values?.optionsList, (item, index) => {
          if (item?.isShow) {
            options[`opt_${index + 1}`] = item?.text;
          }
        });
        data.append(
          'MultipleChoice',
          JSON.stringify([
            {
              num_opts: values?.selectNumbersOfOptions,
              quest_answer: indexOfTrueCheck + 1,
              ...options,
            },
          ])
        );
        return true;
      case questionTypeList[3]?.id:
        let responses: any = {};
        let responsesCheckList: any = [];
        _map(values?.responsesList, (item: any, index) => {
          if (item?.isShow && item?.isCheck) {
            responsesCheckList = [...responsesCheckList, index + 1];
          }
        });
        if (_size(responsesCheckList) === 0) return false;
        _forEach(values?.responsesList, (item, index) => {
          if (item?.isShow) {
            responses[`choice_${index + 1}`] = item?.text;
          }
        });
        data.append(
          'MultipleResponse',
          JSON.stringify([
            {
              num_choices: values?.selectNumbersOfResponses,
              answers: _join(responsesCheckList, ','),
              ...responses,
            },
          ])
        );
        return true;
      case questionTypeList[4]?.id:
        let indexOfDropDownTrueCheck = _findIndex(
          values?.matchingDropDowns,
          (item: any) => item?.isCheck
        );
        if (indexOfDropDownTrueCheck === -1) return false;
        data.append(
          'MatchingDropDown',
          JSON.stringify(
            _map(values?.matchingDropDowns, (item: any) => ({
              id: item.id || UNDEFINED,
              drop_options: item.option,
              right_answer: indexOfDropDownTrueCheck + 1,
            }))
          )
        );
        return true;
      case questionTypeList[5]?.id:
        _forEach(values?.hotsPotList, (item: any, index: any) => {
          if (item?.isShow && item.image?.file) {
            data.append(`image${index + 1}`, item.image.file);
          }
        });
        data.append(
          'Hotspot',
          JSON.stringify([
            {
              numopts: values?.selectNumbersOfHotsPot,
              correct_block: values?.chooseTheCorrectBlock?.id,
            },
          ])
        );
        return true;
      case questionTypeList[6]?.id:
        data.append(
          'FillInTheBlanks',
          JSON.stringify(
            _map(values?.blanksList, (item: any, index: number) => ({
              id: item.id || UNDEFINED,
              blank_options: item?.answer,
              correct_blank: index + 1,
            }))
          )
        );
        return true;
      case questionTypeList[7]?.id:
        data.append(
          'MatchingDragDrop',
          JSON.stringify(
            _map(values?.matchingDragDropList, (item: any) => ({
              id: item.id || UNDEFINED,
              question: item?.question,
              answer: item?.answer,
            }))
          )
        );
        return true;
      default:
        if (!values?.trueFalseSelectAnswer) return false;
        data.append(
          'TrueFalse',
          JSON.stringify([
            {
              quest_answer: values?.trueFalseSelectAnswer?.value,
            },
          ])
        );
        return true;
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      try {
        let data: any = new FormData();
        if (!saveQuestionTypeData(data, values))
          return errorToast(QUESTION_ERROR_TYPE[values?.questionType?.id]);
        setButtonLoading(true);
        if (questionId) data.append('id', questionId);
        if (values?.quizSection?.id)
          data.append('ques_section', values?.quizSection?.id);
        data.append('quiz_id', quizId);
        data.append('quiz_type', values?.questionType?.id);
        data.append('quiz_question', values?.question);
        data.append('answer_desc', values?.answerDescription);
        const response: any = await addUpdateQuery(
          questionId ? '/quiz/details/update' : '/quiz/details/create',
          data,
          questionId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            questionId
              ? 'Question has been updated successfully.'
              : 'Question has been created successfully.'
          );
          dispatch(setQuestionsListRefetch(true));
          return router.push(
            `/quizzes/quiz/${quizId}/view-questions${
              tableFilter?.quizQuestions || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  // Multiple Question
  const addNewQuestion = () => {
    formik.setFieldValue('multipleQuestions', [
      ...formik?.values?.multipleQuestions,
      {
        selectAnswer: EMPTY_STRING,
        trueFalseSelectAnswer: NULL,
      },
    ]);
  };

  const deleteQuestion = (index: number) => {
    formik.setFieldValue(
      'multipleQuestions',
      _filter(
        formik?.values?.multipleQuestions,
        (item: any, key: number) => key !== index
      )
    );
  };

  // Multiple Choice
  const selectNumbersOfOptions = () => {
    let numberOfOptions = parseFloat(formik?.values?.selectNumbersOfOptions);
    if (numberOfOptions <= 6) {
      formik.setFieldValue(
        'optionsList',
        _map(formik?.values?.optionsList, (list: any, index: number) => {
          return {
            isCheck: list?.isCheck,
            text: list?.text,
            isShow: index + 1 <= numberOfOptions ? true : false,
          };
        })
      );
    } else {
      errorToast('Max 6 Options required');
    }
  };

  const handleIsCheck = (index: number, isCheck: boolean) => {
    formik.setFieldValue(
      'optionsList',
      _map(formik?.values?.optionsList, (list: any, key: number) => {
        return {
          ...list,
          isCheck: key === index ? isCheck : false,
        };
      })
    );
  };

  // Multiple Response
  const selectNumbersOfResponses = () => {
    let numberOfOptions = parseFloat(formik?.values?.selectNumbersOfResponses);
    if (numberOfOptions <= 6) {
      formik.setFieldValue(
        'responsesList',
        _map(formik?.values?.responsesList, (list: any, index: number) => {
          return {
            isCheck: list?.isCheck,
            text: list?.text,
            isShow: index + 1 <= numberOfOptions ? true : false,
          };
        })
      );
    } else {
      errorToast('Max 6 Options required');
    }
  };

  const handleIsCheckBox = (index: number, isCheck: boolean) => {
    const newValues = [...formik?.values.responsesList];
    newValues[index].isCheck = isCheck;
    formik.setFieldValue('responsesList', newValues);
  };

  // Matching Drop-Down
  const addNewOption = () => {
    formik.setFieldValue('matchingDropDowns', [
      ...formik?.values?.matchingDropDowns,
      {
        isCheck: false,
        option: EMPTY_STRING,
      },
    ]);
  };

  const deleteOption = (index: number) => {
    formik.setFieldValue(
      'matchingDropDowns',
      _filter(
        formik?.values?.matchingDropDowns,
        (item: any, key: number) => key !== index
      )
    );
  };

  const handleOptionIsCheck = (index: number, isCheck: boolean) => {
    formik.setFieldValue(
      'matchingDropDowns',
      _map(formik?.values?.matchingDropDowns, (list: any, key: number) => {
        return {
          ...list,
          isCheck: key === index ? isCheck : false,
        };
      })
    );
  };

  // Hotspot
  const selectNumbersOfHotsPot = () => {
    let numberOfOptions = parseFloat(formik?.values?.selectNumbersOfHotsPot);
    if (numberOfOptions <= 9) {
      formik.setFieldValue(
        'hotsPotList',
        _map(formik?.values?.hotsPotList, (list: any, index: number) => {
          return {
            image: list?.image,
            isShow: index + 1 <= numberOfOptions ? true : false,
          };
        })
      );
    } else {
      errorToast('Max 9 Options required');
    }
  };

  const setBlocksList = () => {
    let filteredList = _filter(formik?.values?.hotsPotList, { isShow: true });
    return _map(Array(_size(filteredList)), (item, index) => {
      return {
        id: index + 1,
        title: `Block ${index + 1}`,
      };
    });
  };

  // Function to remove the last occurrence of '___' from a string
  const removeLastBlank = (content: string): string => {
    const lastIndex = content.lastIndexOf('___');
    if (lastIndex !== -1) {
      return content.slice(0, lastIndex) + content.slice(lastIndex + 3);
    }
    return content; // Return original content if "___" not found
  };

  // Fill In The Blanks
  const handleAddDeleteBlanksQuestion = (deleteBlank?: boolean) => {
    if (formik?.values?.questionType?.id !== questionTypeList[6]?.id) return;

    if (editorRef.current) {
      const editor = editorRef.current; // Use editorRef correctly without accessing `.editor`
      const content = editor.getContent({ format: 'text' }); // Get text content

      if (deleteBlank) {
        const content = editor.getContent(); // Get current content from TinyMCE
        const updatedContent = removeLastBlank(content);

        // Set the updated content back into TinyMCE
        editor.setContent(updatedContent, { format: 'html' });

        // Update Formik fields after removing text
        formik.setFieldValue('question', updatedContent);
        formik.setFieldValue(
          'blanksList',
          formik.values.blanksList.slice(0, -1)
        );

        return;
      }

      const selection = editor.selection.getRng(); // Get range selection
      if (selection) {
        // Insert '___' at the current cursor position
        editor.insertContent('___');

        // Update Formik fields after inserting text
        formik.setFieldValue('question', editor.getContent());
        formik.setFieldValue('blanksList', [
          ...formik?.values?.blanksList,
          { answer: EMPTY_STRING },
        ]);
      }
    }
  };

  // Matching Drag & Drop
  const addNewOptionForMatching = () => {
    formik.setFieldValue('matchingDragDropList', [
      ...formik?.values?.matchingDragDropList,
      {
        question: EMPTY_STRING,
        answer: EMPTY_STRING,
      },
    ]);
  };

  const deleteOptionForMatching = (index: number) => {
    formik.setFieldValue(
      'matchingDragDropList',
      _filter(
        formik?.values?.matchingDragDropList,
        (item: any, key: number) => key !== index
      )
    );
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta
        title={questionId ? 'Edit Question' : 'Add Question'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {questionId ? 'Edit' : 'Add'} Question
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={questionId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/quizzes/quiz/${quizId}/view-questions${
                    tableFilter?.quizQuestions || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {showSectionDropDown && (
            <SelectBox
              list={quizSectionsList}
              formik={formik}
              name='quizSection'
              label='Select Quiz Section'
              placeHolder='-Select Quiz Section-'
              optionKey='name'
              onDropdownOpen={getQuizSectionsList}
              loading={quizSectionsListLoading}
              marginBottom={15}
              required
            />
          )}
          <SelectBox
            list={questionTypeList}
            formik={formik}
            name='questionType'
            label='Question Type'
            placeHolder='-Select Question Type-'
            optionKey='company_type'
            disabled={questionId}
            marginBottom={15}
            required
          />
          <TextFormatter
            editorRef={editorRef}
            formik={formik}
            name='question'
            label='Question'
            marginBottom={2}
            required
          />
          {formik?.values?.questionType?.id === questionTypeList[0]?.id && (
            <RadioGroupButtons
              label='Select Answer'
              list={quizCheckList.trueFalseSelectAnswer}
              checked={formik?.values?.trueFalseSelectAnswer}
              onClick={(value: any) =>
                formik.setFieldValue('trueFalseSelectAnswer', value)
              }
              marginBottom={2}
            />
          )}
          {formik?.values?.questionType?.id === questionTypeList[1]?.id && (
            <StyledBox>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Add New Question'
                onClick={addNewQuestion}
                width={160}
                marginBottom={
                  _size(formik?.values?.multipleQuestions) > 0 ? 15 : 0
                }
              />
              {_map(
                formik?.values?.multipleQuestions,
                (list: any, index: number) => (
                  <Box key={index} className='question-type-list'>
                    <Grid
                      container
                      spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                      alignItems='center'
                      marginBottom={2}
                    >
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Typography
                          fontSize={18}
                          fontWeight={600}
                          color='var(--color-button-background-alt)'
                        >
                          {`Question ${index + 1}`}
                        </Typography>
                      </Grid>
                      <Grid
                        size={{ xs: 12, sm: 6, md: 6 }}
                        display='flex'
                        justifyContent='flex-end'
                      >
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text='Delete'
                          backgroundColor='var(--color-text-error)'
                          borderColor='var(--color-text-error)'
                          onClick={() => deleteQuestion(index)}
                          width={75}
                        />
                      </Grid>
                    </Grid>
                    <AnswerInputComponent
                      formik={formik}
                      index={index}
                      name={`multipleQuestions[${index}].selectAnswer`}
                      fieldTouched={
                        !_isEmpty(formik?.touched) &&
                        _get(
                          formik?.touched?.multipleQuestions,
                          `[${index}].selectAnswer`
                        )
                      }
                      fieldError={
                        !_isEmpty(formik?.errors) &&
                        _get(
                          formik?.errors?.multipleQuestions,
                          `[${index}].selectAnswer`
                        )
                      }
                      marginBottom={15}
                      required
                    />
                    <RadioGroupButtons
                      list={quizCheckList.trueFalseSelectAnswer}
                      checked={
                        formik?.values?.multipleQuestions[index]
                          ?.trueFalseSelectAnswer
                      }
                      onClick={(value: any) =>
                        formik.setFieldValue(
                          `multipleQuestions[${index}].trueFalseSelectAnswer`,
                          value
                        )
                      }
                      marginBottom={2}
                    />
                  </Box>
                )
              )}
            </StyledBox>
          )}
          {formik?.values?.questionType?.id === questionTypeList[2]?.id && (
            <StyledBox>
              <Typography
                fontSize={18}
                fontWeight={600}
                marginBottom={2}
                color='var(--color-button-background-alt)'
              >
                Select Numbers Of Options
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1.3}>
                <Box>
                  <Input
                    formik={formik}
                    type='number'
                    name='selectNumbersOfOptions'
                    maxLength={1}
                    height={42}
                    minValue={1}
                    maxValue={6}
                  />
                </Box>
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Enter'
                    onClick={selectNumbersOfOptions}
                    width={75}
                    disabled={!formik?.values?.selectNumbersOfOptions}
                  />
                </Box>
              </Stack>
              <Typography
                marginTop={0.625}
                marginBottom={_size(formik?.values?.optionsList) > 0 ? 2 : 0}
              >
                Note: Please enter a value between 1 and 6
              </Typography>
              {_find(formik?.values?.optionsList, ({ isShow }) => isShow) && (
                <Box className='question-type-list'>
                  {_map(
                    formik?.values?.optionsList,
                    (list: any, index: number) =>
                      list?.isShow && (
                        <Stack
                          className='last-child-margin-bottom'
                          direction='row'
                          alignItems='flex-start'
                          spacing={1.3}
                          marginBottom={2}
                        >
                          <Box
                            className='cursor-pointer'
                            onClick={() => handleIsCheck(index, true)}
                            marginTop={'16px !important'}
                          >
                            <RadioButton
                              checked={
                                formik?.values?.optionsList[index]?.isCheck
                              }
                            />
                          </Box>
                          <Box>
                            <Input
                              formik={formik}
                              type='text'
                              name={`optionsList[${index}].text`}
                              value={formik?.values?.optionsList[index]?.text}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.optionsList,
                                  `[${index}].text`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.optionsList,
                                  `[${index}].text`
                                )
                              }
                              required
                            />
                          </Box>
                        </Stack>
                      )
                  )}
                </Box>
              )}
            </StyledBox>
          )}
          {formik?.values?.questionType?.id === questionTypeList[3]?.id && (
            <StyledBox>
              <Typography
                fontSize={18}
                fontWeight={600}
                marginBottom={2}
                color='var(--color-button-background-alt)'
              >
                Select Numbers Of Choices
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1.3}>
                <Box>
                  <Input
                    formik={formik}
                    type='number'
                    name='selectNumbersOfResponses'
                    maxLength={1}
                    height={42}
                    minValue={1}
                    maxValue={6}
                  />
                </Box>
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Enter'
                    onClick={selectNumbersOfResponses}
                    width={75}
                    disabled={!formik?.values?.selectNumbersOfResponses}
                  />
                </Box>
              </Stack>
              <Typography
                marginTop={0.625}
                marginBottom={_size(formik?.values?.responsesList) > 0 ? 2 : 0}
              >
                Note: Please enter a value between 1 and 6
              </Typography>
              {_find(formik?.values?.responsesList, ({ isShow }) => isShow) && (
                <Box className='question-type-list'>
                  {_map(
                    formik?.values?.responsesList,
                    (list: any, index: number) =>
                      list?.isShow && (
                        <Stack
                          className='last-child-margin-bottom'
                          direction='row'
                          alignItems='flex-start'
                          spacing={1.3}
                          marginBottom={2}
                        >
                          <Box
                            className='cursor-pointer'
                            onClick={() =>
                              handleIsCheckBox(
                                index,
                                !formik?.values?.responsesList[index]?.isCheck
                              )
                            }
                            marginTop={'10px !important'}
                          >
                            <CheckBox
                              checked={
                                formik?.values?.responsesList[index]?.isCheck
                              }
                            />
                          </Box>
                          <Box>
                            <Input
                              formik={formik}
                              type='text'
                              name={`responsesList[${index}].text`}
                              value={formik?.values?.responsesList[index]?.text}
                              fieldTouched={
                                !_isEmpty(formik?.touched) &&
                                _get(
                                  formik?.touched?.responsesList,
                                  `[${index}].text`
                                )
                              }
                              fieldError={
                                !_isEmpty(formik?.errors) &&
                                _get(
                                  formik?.errors?.responsesList,
                                  `[${index}].text`
                                )
                              }
                              required
                            />
                          </Box>
                        </Stack>
                      )
                  )}
                </Box>
              )}
            </StyledBox>
          )}
          {formik?.values?.questionType?.id === questionTypeList[4]?.id && (
            <StyledBox>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Add New Option'
                onClick={addNewOption}
                width={146}
                marginBottom={
                  _size(formik?.values?.matchingDropDowns) > 0 ? 15 : 0
                }
              />
              {_map(
                formik?.values?.matchingDropDowns,
                (list: any, index: number) => (
                  <Box key={index} className='question-type-list'>
                    <Grid
                      container
                      spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                      alignItems='center'
                      marginBottom={2}
                    >
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Typography
                          fontSize={18}
                          fontWeight={600}
                          color='var(--color-button-background-alt)'
                        >
                          {`Option ${index + 1}`}
                        </Typography>
                      </Grid>
                      <Grid
                        size={{ xs: 12, sm: 6, md: 6 }}
                        display='flex'
                        justifyContent='flex-end'
                      >
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text='Delete'
                          backgroundColor='var(--color-text-error)'
                          borderColor='var(--color-text-error)'
                          onClick={() => deleteOption(index)}
                          width={75}
                        />
                      </Grid>
                    </Grid>
                    <Stack
                      className='last-child-margin-bottom'
                      direction='row'
                      alignItems='flex-start'
                      spacing={1.3}
                      marginBottom={2}
                    >
                      <Box
                        className='cursor-pointer'
                        onClick={() =>
                          handleOptionIsCheck(
                            index,
                            !formik?.values?.matchingDropDowns[index]?.isCheck
                          )
                        }
                        marginTop={'10px !important'}
                      >
                        <RadioButton
                          checked={
                            formik?.values?.matchingDropDowns[index]?.isCheck
                          }
                        />
                      </Box>
                      <Box>
                        <OptionInputComponent
                          formik={formik}
                          index={index}
                          name={`matchingDropDowns[${index}].option`}
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.matchingDropDowns,
                              `[${index}].option`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.matchingDropDowns,
                              `[${index}].option`
                            )
                          }
                          required
                        />
                      </Box>
                    </Stack>
                  </Box>
                )
              )}
            </StyledBox>
          )}
          {formik?.values?.questionType?.id === questionTypeList[5]?.id && (
            <Box>
              <Typography
                fontSize={18}
                fontWeight={600}
                marginBottom={2}
                color='var(--color-button-background-alt)'
              >
                Select Numbers Of Blocks
              </Typography>
              <Stack direction='row' alignItems='center' spacing={1.3}>
                <Box>
                  <Input
                    formik={formik}
                    type='number'
                    name='selectNumbersOfHotsPot'
                    maxLength={1}
                    height={42}
                    minValue={1}
                    maxValue={9}
                  />
                </Box>
                <Box>
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Enter'
                    onClick={selectNumbersOfHotsPot}
                    width={75}
                    disabled={!formik?.values?.selectNumbersOfHotsPot}
                  />
                </Box>
              </Stack>
              <Typography
                marginTop={0.625}
                marginBottom={_size(formik?.values?.hotsPotList) > 0 ? 2 : 0}
              >
                Note: Please enter a value between 1 and 9
              </Typography>
              {_find(formik?.values?.hotsPotList, ({ isShow }) => isShow) && (
                <StyledBox>
                  {_map(
                    formik?.values?.hotsPotList,
                    (list: any, index: number) =>
                      list?.isShow && (
                        <Box>
                          <File
                            formik={formik}
                            label={`Block ${index + 1}`}
                            name={`hotsPotList[${index}].image`}
                            value={formik?.values?.hotsPotList[index]?.image}
                            acceptFile={SUPPORTED_IMAGE_EXTENSIONS}
                            message='(Maximum file size: 2 MB :: Type : JPG, PNG, or JPEG only)'
                            marginBottom={15}
                            fileSize={2}
                            fieldTouched={
                              !_isEmpty(formik?.touched) &&
                              _get(
                                formik?.errors?.hotsPotList,
                                `[${index}].image`
                              )
                            }
                            fieldError={
                              !_isEmpty(formik?.errors) &&
                              _get(
                                formik?.errors?.hotsPotList,
                                `[${index}].image`
                              )
                            }
                            required
                          />
                          <UploadedFileView
                            show={
                              formik?.values?.hotsPotList[index]?.image
                                ?.fileView ||
                              formik?.values?.hotsPotList[index]?.image
                                ?.uploadedFileView
                            }
                            src={
                              formik?.values?.hotsPotList[index]?.image
                                ?.fileView ||
                              formik?.values?.hotsPotList[index]?.image
                                ?.uploadedFileView
                            }
                            alt='Challenge Logo'
                            loading={logoLoading}
                            setLoading={setLogoLoading}
                            onClick={() =>
                              formik.setFieldValue(
                                `hotsPotList[${index}].image`,
                                NULL
                              )
                            }
                            marginBottom={15}
                          />
                        </Box>
                      )
                  )}
                  <SelectBox
                    list={setBlocksList()}
                    formik={formik}
                    name='chooseTheCorrectBlock'
                    label='Choose The Correct Block'
                    optionKey='title'
                    disableClearable
                  />
                </StyledBox>
              )}
            </Box>
          )}
          {formik?.values?.questionType?.id === questionTypeList[6]?.id && (
            <StyledBox>
              <Typography marginBottom={2}>
                <Typography
                  variant='caption'
                  fontWeight={600}
                  marginRight={0.625}
                >
                  Note:
                </Typography>
                After inserting a blank, make sure the cursor is placed within a
                paragraph. Then click the add answer for blank button to
                automatically add a blank answer.
              </Typography>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Add Answer For Blank ___'
                onClick={() => handleAddDeleteBlanksQuestion()}
                width={216}
                marginBottom={_size(formik?.values?.blanksList) > 0 ? 15 : 0}
              />
              {_map(formik?.values?.blanksList, (list: any, index: number) => {
                let lastIndex = _size(formik?.values?.blanksList) === index + 1;
                return (
                  <Box key={index} className='question-type-list'>
                    <Grid
                      container
                      spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                      alignItems='center'
                      marginBottom={2}
                    >
                      <Grid
                        size={{
                          xs: 12,
                          sm: lastIndex ? 6 : 12,
                          md: lastIndex ? 6 : 12,
                        }}
                      >
                        <Typography
                          fontSize={18}
                          fontWeight={600}
                          color='var(--color-button-background-alt)'
                        >
                          {`Answer Of Blank ${index + 1}`}
                        </Typography>
                      </Grid>
                      {lastIndex && (
                        <Grid
                          size={{ xs: 12, sm: 6, md: 6 }}
                          display='flex'
                          justifyContent='flex-end'
                        >
                          <Button
                            variant={BUTTON_VARIANT_TYPE.CONTAINED}
                            text='Delete'
                            backgroundColor='var(--color-text-error)'
                            borderColor='var(--color-text-error)'
                            onClick={() => handleAddDeleteBlanksQuestion(true)}
                            width={75}
                          />
                        </Grid>
                      )}
                    </Grid>
                    <Input
                      formik={formik}
                      type='text'
                      name={`blanksList[${index}].answer`}
                      value={formik?.values?.blanksList[index]?.answer}
                      fieldTouched={
                        !_isEmpty(formik?.touched) &&
                        _get(formik?.touched?.blanksList, `[${index}].answer`)
                      }
                      fieldError={
                        !_isEmpty(formik?.errors) &&
                        _get(formik?.errors?.blanksList, `[${index}].answer`)
                      }
                      required
                    />
                  </Box>
                );
              })}
            </StyledBox>
          )}
          {formik?.values?.questionType?.id === questionTypeList[7]?.id && (
            <StyledBox>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Add New Option'
                onClick={addNewOptionForMatching}
                width={142}
                marginBottom={
                  _size(formik?.values?.matchingDragDropList) > 0 ? 15 : 0
                }
              />
              {_map(
                formik?.values?.matchingDragDropList,
                (list: any, index: number) => (
                  <Box key={index} className='question-type-list'>
                    <Grid
                      container
                      spacing={{ xs: 2, sm: 2.5, md: 2.5 }}
                      alignItems='center'
                      marginBottom={2}
                    >
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <Typography
                          fontSize={18}
                          fontWeight={600}
                          color='var(--color-button-background-alt)'
                        >
                          {`Option ${index + 1}`}
                        </Typography>
                      </Grid>
                      <Grid
                        size={{ xs: 12, sm: 6, md: 6 }}
                        display='flex'
                        justifyContent='flex-end'
                      >
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text='Delete'
                          backgroundColor='var(--color-text-error)'
                          borderColor='var(--color-text-error)'
                          onClick={() => deleteOptionForMatching(index)}
                          width={75}
                        />
                      </Grid>
                    </Grid>
                    <Grid container spacing={{ xs: 2, sm: 2.5, md: 2.5 }}>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <MatchingAnswerInputComponent
                          formik={formik}
                          index={index}
                          name={`matchingDragDropList[${index}].question`}
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.matchingDragDropList,
                              `[${index}].question`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.matchingDragDropList,
                              `[${index}].question`
                            )
                          }
                          required
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <MatchingQuestionInputComponent
                          formik={formik}
                          index={index}
                          name={`matchingDragDropList[${index}].answer`}
                          fieldTouched={
                            !_isEmpty(formik?.touched) &&
                            _get(
                              formik?.touched?.matchingDragDropList,
                              `[${index}].answer`
                            )
                          }
                          fieldError={
                            !_isEmpty(formik?.errors) &&
                            _get(
                              formik?.errors?.matchingDragDropList,
                              `[${index}].answer`
                            )
                          }
                          marginBottom={15}
                          required
                        />
                      </Grid>
                    </Grid>
                  </Box>
                )
              )}
            </StyledBox>
          )}
          <TextFormatter
            formik={formik}
            name='answerDescription'
            label='Answer Description'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddQuestion,
  modulesAccess?.questions?.quizzes?.quizes?.viewQuestions?.add
);
