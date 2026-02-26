'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _map from 'lodash/map';

// Common Components
import SingleButton from '@/components/CheckBox/singleButton';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { hraQuestionsList, hraCheckList } from '@common/mocks/hraAndEha';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import {
  setQuestionsListRefetch,
  setChangeQuestionsOrderListRefetch,
} from '@/redux/slices/hraSlice';

// API
import { useApiQueries } from '@/api';

const AddQuestion = () => {
  const params = useParams<{ questionTypeId: string; id: string[] }>();
  const questionTypeId = params?.questionTypeId
    ? parseInt(params?.questionTypeId)
    : NULL;
  const questionId = params?.id?.[0] ? parseInt(params?.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const getQuestionSectionName = () => {
    return _find(hraQuestionsList, { id: questionTypeId })?.title;
  };

  useBreadcrumb('Questions', [
    {
      title: 'Home',
      path: '/dashboard',
    },
    {
      title: getQuestionSectionName(),
      path: `/hra/questions/${questionTypeId}`,
      filterKay: 'questionSection',
    },
    { title: questionId ? 'Edit' : 'Add', path: '#', isActive: true },
  ]);

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [parentQuestionsListLoading, setParentQuestionsListLoading] =
    useState(false);
  const [parentQuestionsList, setParentQuestionsList] =
    useState<any>(EMPTY_ARRAY);
  const [allOrganizations, setAllOrganizations] = useState(false);
  const [notApplicableOption, setNotApplicableOption] = useState(false);
  const [isMandatory, setIsMandatory] = useState(false);
  const [parentQuestionOptionsList, setParentQuestionOptionsList] =
    useState<any>(EMPTY_ARRAY);
  const [initialValues] = useState<any>({
    parentQuestion: NULL,
    parentQuestionOptionType: NULL,
    questionTitle: EMPTY_STRING,
    optionType: hraCheckList?.addQuestions?.optionType[0],
    showTo: hraCheckList?.addQuestions?.showTo[2],
    organizations: EMPTY_ARRAY,
    scriptInformation: EMPTY_STRING,
    questionCode: EMPTY_STRING,
    chartGroup: EMPTY_STRING,
    maleSectionWeight: EMPTY_STRING,
    femaleSectionWeight: EMPTY_STRING,
    ageConsidered: hraCheckList?.addQuestions?.ageConsidered[1],
    ageLimit: EMPTY_STRING,
    ageConditionOptions: hraCheckList?.addQuestions?.ageConditionOptions[0],
  });

  const getParentQuestionsList = async () => {
    setParentQuestionsListLoading(true);
    try {
      const response: any = await getListQuery(
        '/health-assessment/questions/list',
        {
          questioncat_id: questionTypeId,
          parent: questionId ? 1 : UNDEFINED,
          parent_question: questionId || UNDEFINED,
        }
      );
      if (response?.data?.success) {
        setParentQuestionsList(response?.data?.data?.list);
        return setParentQuestionsListLoading(false);
      }
      setParentQuestionsListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setParentQuestionsListLoading(false);
      return serverErrorToast(error);
    }
  };

  const getOptionsList = async (value: any, parentOptionId?: number) => {
    try {
      const response: any = await getListQuery(
        '/health-assessment/options/list',
        {
          question_id: value?.id,
          parent: 1,
        }
      );
      if (response?.data?.success) {
        let setOptionList = _map(response?.data?.data, (item: any) => ({
          name: item.option_title,
          value: item.id,
        }));
        if (questionId) {
          formik.setFieldValue(
            'parentQuestionOptionType',
            _find(setOptionList, { value: parentOptionId }) || setOptionList[0]
          );
        } else {
          formik.setFieldValue('parentQuestionOptionType', setOptionList[0]);
        }
        return setParentQuestionOptionsList(setOptionList);
      }
      serverErrorToast(response);
    } catch (error) {
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/health-assessment/questions/get-one',
        {
          id: questionId,
        }
      );
      if (response?.data?.success) {
        if (response?.data?.data?.parent) {
          getOptionsList(
            response?.data?.data?.parent,
            response?.data?.data?.parent_option_id
          );
        }
        formik.setFieldValue(
          'questionTitle',
          response?.data?.data?.question_title || EMPTY_STRING
        );
        formik.setFieldValue(
          'optionType',
          _find(hraCheckList?.addQuestions?.optionType, {
            value: response?.data?.data?.type,
          }) || hraCheckList?.addQuestions?.optionType[0]
        );
        formik.setFieldValue(
          'showTo',
          _find(hraCheckList?.addQuestions?.showTo, {
            value: response?.data?.data?.show,
          }) || hraCheckList?.addQuestions?.showTo[0]
        );
        formik.setFieldValue(
          'parentQuestion',
          response?.data?.data?.parent || NULL
        );
        formik.setFieldValue(
          'organizations',
          response?.data?.data?.company || EMPTY_ARRAY
        );
        if (parseInt(response?.data?.data?.company_id) === 0) {
          setAllOrganizations(true);
        }
        setIsMandatory(response?.data?.data?.required === 1 ? true : false);
        setNotApplicableOption(response?.data?.data?.na === 1 ? true : false);
        formik.setFieldValue(
          'scriptInformation',
          response?.data?.data?.general || EMPTY_STRING
        );
        formik.setFieldValue(
          'questionCode',
          response?.data?.data?.question_code || EMPTY_STRING
        );
        formik.setFieldValue(
          'chartGroup',
          response?.data?.data?.chart_group || EMPTY_STRING
        );
        formik.setFieldValue(
          'maleSectionWeight',
          response?.data?.data?.msection_wt || EMPTY_STRING
        );
        formik.setFieldValue(
          'femaleSectionWeight',
          response?.data?.data?.fsection_wt || EMPTY_STRING
        );
        formik.setFieldValue(
          'ageConsidered',
          _find(hraCheckList?.addQuestions?.ageConsidered, {
            value: response?.data?.data?.age_considered,
          }) || hraCheckList?.addQuestions?.ageConsidered[1]
        );
        formik.setFieldValue(
          'ageLimit',
          response?.data?.data?.age_limit || EMPTY_STRING
        );
        formik.setFieldValue(
          'ageConditionOptions',
          _find(hraCheckList?.addQuestions?.ageConditionOptions, {
            value: response?.data?.data?.age_condition,
          }) || hraCheckList?.addQuestions?.ageConditionOptions[0]
        );
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (questionId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    questionTitle: Yup.string().required('Question title is required.'),
    ageLimit: Yup.string().when('ageConsidered', (condition, schema) =>
      condition[0]?.value === 1
        ? schema.required('Age limit is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          questionId
            ? '/health-assessment/questions/update'
            : '/health-assessment/questions/create',
          {
            id: questionId ? questionId : UNDEFINED,
            questioncat_id: questionTypeId,
            parent_id: values?.parentQuestion?.id || UNDEFINED,
            parent_option_id: values?.parentQuestion?.id
              ? values?.parentQuestionOptionType?.value
              : UNDEFINED,
            question_title: values?.questionTitle,
            type: values?.optionType?.value,
            na:
              values?.optionType?.value === 3
                ? notApplicableOption
                  ? 1
                  : 0
                : 0,
            show: values?.showTo?.value,
            company_id:
              allOrganizations || _size(values?.organizations) === 0
                ? 0
                : getMultipleSelectBoxIds(values?.organizations),
            required: isMandatory ? 1 : 0,
            general: values?.scriptInformation,
            question_code: values?.questionCode,
            chart_group: values?.chartGroup,
            msection_wt: values?.maleSectionWeight,
            fsection_wt: values?.femaleSectionWeight,
            age_considered: values?.ageConsidered?.value,
            age_limit:
              values?.ageConsidered?.value === 1 ? values?.ageLimit : UNDEFINED,
            age_condition:
              values?.ageConsidered?.value === 1
                ? values?.ageConditionOptions?.value
                : UNDEFINED,
          },
          questionId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            questionId
              ? 'Question has been updated successfully.'
              : 'Question has been created successfully.'
          );
          dispatch(
            setQuestionsListRefetch({ id: questionTypeId, status: true })
          );
          dispatch(
            setChangeQuestionsOrderListRefetch({
              id: questionTypeId,
              status: true,
            })
          );
          return router.push(
            `/hra/questions/${questionTypeId}${
              tableFilter[`questionSection${questionTypeId}`] || EMPTY_STRING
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

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title='Add Question' description='' />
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
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={questionId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/hra/questions/${questionTypeId}${
                      tableFilter[`questionSection${questionTypeId}`] ||
                      EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Typography fontSize={18} fontWeight={600} marginBottom={3.25}>
            {getQuestionSectionName()}
          </Typography>
          <SelectBox
            list={parentQuestionsList}
            formik={formik}
            name='parentQuestion'
            label='Parent Question'
            placeHolder='-Select Parent Question-'
            optionKey='question_title'
            onDropdownOpen={getParentQuestionsList}
            onChange={(value: any) => {
              setParentQuestionOptionsList(EMPTY_ARRAY);
              getOptionsList(value);
            }}
            loading={parentQuestionsListLoading}
            marginBottom={15}
            disabled={questionId && !formik?.values?.parentQuestion}
          />
          {formik?.values?.parentQuestion && (
            <RadioGroupButtons
              label='Parent Question Option Type'
              list={parentQuestionOptionsList}
              checked={formik?.values?.parentQuestionOptionType}
              onClick={(value: any) =>
                formik.setFieldValue('parentQuestionOptionType', value)
              }
              marginBottom={3}
              flexDirection
            />
          )}
          <Input
            formik={formik}
            type='text'
            name='questionTitle'
            label='Question Title'
            marginBottom={15}
            required
          />
          {!questionId ? (
            <RadioGroupButtons
              label='Option Type'
              list={hraCheckList?.addQuestions?.optionType}
              checked={formik?.values?.optionType}
              onClick={(value: any) =>
                formik.setFieldValue('optionType', value)
              }
              marginBottom={3}
            />
          ) : (
            <Box>
              <Typography marginBottom={1.125} color='var(--color-common-text)'>
                Option Type
              </Typography>
              <Typography
                fontSize={16}
                color='var(--color-title)'
                marginBottom={2.5}
              >
                {formik?.values?.optionType?.name}
              </Typography>
            </Box>
          )}
          {formik?.values?.optionType?.value === 3 && (
            <SingleButton
              title='Not Applicable Option'
              checked={notApplicableOption}
              onClick={() => setNotApplicableOption(!notApplicableOption)}
              marginBottom={2}
            />
          )}
          <RadioGroupButtons
            label='Show To'
            list={hraCheckList?.addQuestions?.showTo}
            checked={formik?.values?.showTo}
            onClick={(value: any) => formik.setFieldValue('showTo', value)}
            marginBottom={3}
          />
          <Box>
            <Typography variant='h2' marginTop={0.625} marginBottom={2}>
              Organization
            </Typography>
            <SingleButton
              title='Select All Organizations'
              checked={allOrganizations}
              textColor='var(--color-common-text)'
              onClick={() => setAllOrganizations(!allOrganizations)}
              marginBottom={1.5}
            />
            {!allOrganizations && (
              <SelectBox
                list={organizationsList}
                formik={formik}
                name='organizations'
                placeHolder='-Select Organizations-'
                onDropdownOpen={() =>
                  dispatch(setOrganizationsList(getListQuery))
                }
                optionKey='company_name'
                loading={isLoading === 'organizations'}
                disabled={allOrganizations}
                marginBottom={15}
                multiple
              />
            )}
          </Box>
          <SingleButton
            title='(Note:- For Compulsory Questions)'
            checked={isMandatory}
            onClick={() => setIsMandatory(!isMandatory)}
            marginBottom={2}
          />
          <Input
            formik={formik}
            type='textarea'
            name='scriptInformation'
            label='Script / Information'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <Input
            formik={formik}
            type='text'
            name='questionCode'
            label='Question Code'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='text'
            name='chartGroup'
            label='Chart Group'
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='number'
            name='maleSectionWeight'
            label='Male Section Weight'
            maxLength={3}
            marginBottom={15}
          />
          <Input
            formik={formik}
            type='number'
            name='femaleSectionWeight'
            label='Female Section Weight'
            maxLength={3}
            marginBottom={15}
          />
          <RadioGroupButtons
            label='Age Considered'
            list={hraCheckList?.addQuestions?.ageConsidered}
            checked={formik?.values?.ageConsidered}
            onClick={(value: any) =>
              formik.setFieldValue('ageConsidered', value)
            }
            marginBottom={formik?.values?.ageConsidered?.value === 1 ? 2 : 0}
          />
          {formik?.values?.ageConsidered?.value === 1 && (
            <Box>
              <Input
                formik={formik}
                type='number'
                name='ageLimit'
                label='Age Limit'
                maxLength={3}
                marginBottom={15}
                required
              />
              <RadioGroupButtons
                label='Age Condition Options'
                list={hraCheckList?.addQuestions?.ageConditionOptions}
                checked={formik?.values?.ageConditionOptions}
                onClick={(value: any) =>
                  formik.setFieldValue('ageConditionOptions', value)
                }
                marginBottom={3}
              />
            </Box>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddQuestion, modulesAccess?.hra?.questions?.add);
