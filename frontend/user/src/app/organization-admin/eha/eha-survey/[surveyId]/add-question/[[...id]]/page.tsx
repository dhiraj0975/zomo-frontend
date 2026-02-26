'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import _size from 'lodash/size';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { ehaCheckList } from '@common/mocks/hraAndEha';
import RadioButton from '@/components/RadioButton';
import ControlledCheckbox from '@/components/CheckBox';
import Typography from '@mui/material/Typography';
import {
  addUpdateEhaSurveyQue,
  ehaSurveyOptionList,
  ehaSurveyQueList,
  getEhaSurveyResultList,
  getOneEhaSurveyQue,
  getOneEhaSurveyTab,
} from '@/redux/actions/oragnizationActions/eha';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import FocusError from '@/components/FocusError';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddEHAQuestion = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Eha'],
    },
  });
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const { surveyId, id } = useParams<{
    surveyId: string;
    id: string[];
  }>();
  const editId = _size(id) > 0 ? parseInt(id[0] ?? '') : NULL;
  const [tabLoading, setTabLoading] = useState(false);
  const [questionList, setQuestionList] = useState([]);
  const [questionLoading, setQuestionLoading] = useState(false);
  const [optionLoading, setOptionLoading] = useState(false);
  const [optionList, setOptionList] = useState([]);
  const [resultList, setResultList] = useState([]);
  const [resultLoading, setResultLoading] = useState(false);
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    tab_id: Yup.object().required('Tab is required'),
    type: Yup.object().required('Type is required'),
    question_title: Yup.string()
      .required('Question is required')
      .test(
        'is-blank-space',
        'One blank space (___) is required in question',
        (value, context) => {
          const { question_type } = context.parent;
          let matches = value?.match(/___/g);
          if (question_type === 4 && _size(matches) === 0) {
            return false;
          }
          return true;
        }
      )
      .test(
        'is-blank-space',
        'Question can have only one blank space (___)',
        (value, context) => {
          let matches = value?.match(/___/g);
          if (_size(matches) > 1) {
            return false;
          }
          return true;
        }
      ),
    question_type: Yup.number().required('Question Type is required'),
    show_gender: Yup.number().required('Show To is required'),
    age_limit: Yup.number()
      .min(1, "Age Limit can't be less than 1")
      .when('age_considered', (condition, schema) => {
        return condition[0] === 1
          ? schema.required('Age Limit is required')
          : schema.notRequired();
      }),
  });

  const formik = useFormik({
    initialValues: {
      tab_id: NULL,
      type: NULL,
      question_title: EMPTY_STRING,
      parent_id: NULL,
      parent_option_id: NULL,
      question_type: ehaCheckList.assessmentQuestionsQueRadio[0]?.value,
      show_gender: ehaCheckList.genderShowRadio[0]?.value,
      required: 0,
      m_section_weight: NULL,
      f_section_weight: NULL,
      age_considered: ehaCheckList.ageConsiderRadio[1]?.value,
      age_condition: ehaCheckList.ageConditionRadio[0]?.value,
      age_limit: NULL,
      result_type: NULL,
    } as any,
    validationSchema,
    onSubmit: async (values) => {
      handleAddUpdateQuestion(values);
    },
  });

  const handleAddUpdateQuestion = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      tab_id: values.tab_id ? values.tab_id.id : EMPTY_STRING,
      type: values.type.id,
      parent_id: values.parent_id ? values.parent_id.question_id : EMPTY_STRING,
      parent_option_id:
        values.parent_id && values.parent_option_id
          ? values.parent_option_id.option_id
          : EMPTY_STRING,
      question_type: values.question_type,
      show_gender: values.show_gender,
      required: values.required,
      m_section_weight: values.m_section_weight || EMPTY_STRING,
      f_section_weight: values.f_section_weight || EMPTY_STRING,
      age_considered: values.age_considered,
      age_condition:
        values.age_considered === 1 ? values.age_condition : UNDEFINED,
      age_limit: values.age_considered === 1 ? values.age_limit : UNDEFINED,
      result_type: values.result_type ? values.result_type.id : EMPTY_STRING,
      question_title: values.question_title,
    };
    const res = await addUpdateEhaSurveyQue(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res.message);
      router.push(`${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions`);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getTabData = async () => {
    setTabLoading(true);

    const res = await getOneEhaSurveyTab(getOneQuery, {
      id: surveyId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('tab_id', {
        id: res?.data?.id,
        title: res?.data?.title,
      });
    } else {
      serverErrorToast(res);
    }
    setTabLoading(false);
  };

  const getQuestionList = async () => {
    setQuestionLoading(true);
    const res = await ehaSurveyQueList(getListQuery, {
      tab_id: surveyId,
      order_by: 'id',
      order: 'ASC',
      id: editId,
    });
    if (res?.success === 1) {
      setQuestionList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setQuestionLoading(false);
  };

  const getOptionList = async (id?: number) => {
    if (!id) return;
    setOptionLoading(true);
    const res = await ehaSurveyOptionList(getListQuery, {
      question_id: id,
      order_by: 'id',
      order: 'ASC',
    });
    if (res?.success === 1) {
      setOptionList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setOptionLoading(false);
  };
  const getResultList = async () => {
    setResultLoading(true);
    const res = await getEhaSurveyResultList(getListQuery, {
      tab_id: surveyId,
    });
    if (res?.success === 1) {
      setResultList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setResultLoading(false);
  };

  useEffect(() => {
    if (!editId) {
      getTabData();
    }
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneEhaSurveyQue(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('tab_id', res?.data?.at || NULL);
      formik.setFieldValue(
        'type',
        _find(ehaCheckList.assessmentQuestionsType, { id: res?.data.type }) ||
          NULL
      );
      formik.setFieldValue(
        'question_title',
        res?.data?.question_detail?.question_title
      );
      formik.setFieldValue('parent_id', res?.data?.aqd);
      formik.setFieldValue('parent_option_id', res?.data?.aod);
      formik.setFieldValue('required', res?.data?.required);
      formik.setFieldValue('m_section_weight', res?.data?.m_section_weight);
      formik.setFieldValue('f_section_weight', res?.data?.f_section_weight);
      formik.setFieldValue('age_considered', res?.data?.age_considered);
      formik.setFieldValue('age_condition', res?.data?.age_condition);
      formik.setFieldValue('age_limit', res?.data?.age_limit);
      formik.setFieldValue('result_type', res?.data?.ar || NULL);
      formik.setFieldValue('show_gender', res?.data?.show_gender || 0);
      formik.setFieldValue(
        'question_type',
        res?.data.question_type ||
          ehaCheckList.assessmentQuestionsQueRadio[0]?.value
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle={editId ? 'Edit Question' : 'Add Question'}
      plugin='Hra'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            // router.push(`${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions`);
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <FocusError formik={formik} />
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <SelectBox
            list={[]}
            loading={tabLoading}
            formik={formik}
            name={`tab_id`}
            value={formik?.values?.tab_id}
            label='Select Tabs'
            optionKey='title'
            mb={'0'}
            disabled
          />
          <SelectBox
            list={ehaCheckList.assessmentQuestionsType}
            formik={formik}
            name='type'
            label='Select Type'
            optionKey='name'
            mb={'0'}
            required
          />
        </Stack>
        <Input
          formik={formik}
          name='question_title'
          label='Question'
          helperText={'Note : Use three underscore (___) for create blank.'}
          required
        />
        {formik.values.type?.['id'] === 1 && (
          <Fragment>
            {formik.values.question_type !== 4 && (
              <Fragment>
                <SelectBox
                  loading={questionLoading}
                  list={questionList}
                  formik={formik}
                  name={`parent_id`}
                  value={formik?.values?.parent_id}
                  onDropdownOpen={getQuestionList}
                  onChange={(newValue: any) => {
                    getOptionList(newValue?.question_id);
                    formik.setFieldValue('parent_option_id', NULL);
                  }}
                  label='Parent Question'
                  optionKey='question_title'
                  mb={'0'}
                />
                {formik.values.parent_id && (
                  <SelectBox
                    loading={optionLoading}
                    list={optionList}
                    formik={formik}
                    name={`parent_option_id`}
                    value={formik?.values?.parent_option_id}
                    onDropdownOpen={() => {
                      getOptionList(formik.values.parent_id?.question_id);
                    }}
                    label='Parent Option'
                    optionKey='option_title'
                    mb={'0'}
                  />
                )}
              </Fragment>
            )}

            <RadioButton
              formik={formik}
              list={ehaCheckList.assessmentQuestionsQueRadio}
              label={'Options Type'}
              name={`question_type`}
              required
              size={'small'}
              disabled={editId ? true : false}
            />
            <RadioButton
              formik={formik}
              list={ehaCheckList.genderShowRadio}
              label={'Show To'}
              name={`show_gender`}
              required
              size={'small'}
            />
            <Stack direction={'row'} flexWrap={'wrap'} alignItems={'center'}>
              <ControlledCheckbox
                formik={formik}
                name='required'
                label='Mandatory'
                tooltip={false}
              />
              <Typography
                variant='caption'
                color={'var(--placeholder-text-color)'}
              >
                {t('(Note:- For compulsory Questions)')}
              </Typography>
            </Stack>
            <Stack
              direction={{ sm: 'column', md: 'row' }}
              gap={{ xs: '16px', md: '24px' }}
            >
              <Input
                formik={formik}
                name='m_section_weight'
                label='Male Section Weight'
                type='number'
                minValue={0}
              />
              <Input
                formik={formik}
                name='f_section_weight'
                label='Female Section Weight'
                type='number'
                minValue={0}
              />
            </Stack>
            <RadioButton
              formik={formik}
              list={ehaCheckList.ageConsiderRadio}
              label={'Age Considered'}
              name={`age_considered`}
              size={'small'}
            />
            {formik.values.age_considered === 1 && (
              <Fragment>
                <RadioButton
                  formik={formik}
                  list={ehaCheckList.ageConditionRadio}
                  label={'Age Condition Options'}
                  name={`age_condition`}
                  size={'small'}
                />
                <Input
                  formik={formik}
                  name='age_limit'
                  label='Age Limit'
                  type='number'
                  minValue={0}
                  required
                />
              </Fragment>
            )}
            <SelectBox
              list={resultList}
              loading={resultLoading}
              onDropdownOpen={getResultList}
              formik={formik}
              name={`result_type`}
              value={formik?.values?.result_type}
              label='Result Type'
              optionKey='aqd.question_title'
              mb={'0'}
            />
          </Fragment>
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(`${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions`);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddEHAQuestion, modulesAccess.eha, 'Hra');
