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
import useLangTranslation from '@/contexts/useLangTranslation';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _find from 'lodash/find';
import { ehaCheckList } from '@common/mocks/hraAndEha';
import TextFormatter from '@/components/TextFormatter';
import {
  addUpdateEhaSurveyOption,
  ehaSurveyOptionList,
  getOneEhaSurveyOption,
  getOneEhaSurveyQue,
} from '@/redux/actions/oragnizationActions/eha';
import WithRole from '@/utils/withRole';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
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
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();
  const { surveyId, questionId, id } = useParams<{
    surveyId: string;
    questionId: string;
    id: string[];
  }>();
  const [questionData, setQuestionData] = useState<any>(NULL);
  const [optionList, setOptionList] = useState<any>([]);
  const [optionLoading, setOptionLoading] = useState(false);
  const editId = _size(id) > 0 ? parseInt(id[0] ?? '') : NULL;
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const validationSchema = Yup.object().shape({
    option_title: Yup.string().when('queData', (condition, schema) =>
      condition[0]?.question_type !== 4
        ? schema.required('Option Title Is Required')
        : schema.notRequired()
    ),
    range_type: Yup.object().when('queData', (condition, schema) =>
      condition[0]?.question_type === 4
        ? schema.required('Level Is Required')
        : schema.notRequired()
    ),
    risk_rating: Yup.object().required('Level Is Required'),
    start_value: Yup.number().when('queData', (condition, schema) =>
      condition[0]?.question_type === 4
        ? schema.required('Start Value Is Required')
        : schema.notRequired()
    ),
    end_value: Yup.number().when('range_type', (condition, schema) =>
      condition[0]?.id === 5
        ? schema.required('End Value Is Required')
        : schema.notRequired()
    ),
    type: Yup.object().when('queData', (condition, schema) =>
      condition[0]?.question_type === 3
        ? schema.required('Type Is Required')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues: {
      queData: NULL,
      range_type: NULL,
      type: NULL,
      option_title: EMPTY_STRING,
      risk_rating: NULL,
      message_add: EMPTY_STRING,
      start_value: NULL,
      end_value: NULL,
      parent_id: NULL,
    } as any,
    validationSchema,
    onSubmit: async (values) => {
      handleAddUpdateOptions(values);
    },
  });

  const handleAddUpdateOptions = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      question_id: questionId || UNDEFINED,
      range_type: values.range_type?.id,
      type: values.type?.id || UNDEFINED,
      option_title: values.option_title || UNDEFINED,
      risk_rating: values.risk_rating?.id,
      message_add:
        questionData?.ar?.type === 1 ||
        questionData?.ar?.type === 2 ||
        questionData?.ar?.type === 3
          ? values.message_add
          : UNDEFINED,
      start_value: values.start_value || UNDEFINED,
      end_value: values.end_value || UNDEFINED,
      parent_id: values.parent_id?.id || UNDEFINED,
    };

    const res = await addUpdateEhaSurveyOption(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(
        `${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions/${questionId}/options`
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (_isEmpty(questionData)) getQuestionDetails();

    if (!_isEmpty(questionData)) {
      if (questionData?.question_type === 1)
        getOptionList(parseInt(questionId));
    }
  }, [questionData, questionId]);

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

  const getQuestionDetails = async () => {
    setLoading(true);
    const res = await getOneEhaSurveyQue(getOneQuery, {
      id: parseInt(questionId),
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('queData', res?.data);
      setQuestionData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneEhaSurveyOption(getOneQuery, {
      id: editId,
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue(
        'range_type',
        _find(ehaCheckList.answerTypeOptions, { id: res?.data?.range_type }) ||
          NULL
      );
      formik.setFieldValue(
        'type',
        _find(ehaCheckList.multipleDropdownOptions, { id: res?.data?.type }) ||
          NULL
      );
      formik.setFieldValue(
        'risk_rating',
        _find(ehaCheckList.riskLevelList, { id: res?.data?.risk_rating }) ||
          NULL
      );
      formik.setFieldValue('option_title', res?.data?.aod?.option_title);
      formik.setFieldValue('message_add', res?.data?.message_add);
      formik.setFieldValue('start_value', res?.data?.start_value || '0');
      formik.setFieldValue('end_value', res?.data?.end_value);
      formik.setFieldValue('parent_id', res?.data?.parent_option || NULL);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='EHA'
      pageTitle={editId ? 'Edit Option' : 'Add Option'}
      plugin='Hra'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            // router.push(
            //   `${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions/${questionId}/options`
            // );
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
        {questionData?.question_type === 4 ? (
          <Fragment>
            <SelectBox
              list={ehaCheckList.answerTypeOptions}
              formik={formik}
              name={`range_type`}
              value={formik?.values?.range_type}
              label='Select Value Option'
              optionKey='name'
              mb={'0'}
              required
            />
            {formik?.values?.range_type && (
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <Input
                  formik={formik}
                  name='start_value'
                  label='value'
                  type='number'
                  minValue={0}
                  required
                />
                {formik?.values?.range_type?.id === 5 && (
                  <Input
                    formik={formik}
                    name='end_value'
                    label='End Range'
                    type='number'
                    minValue={0}
                    required
                  />
                )}
              </Stack>
            )}
          </Fragment>
        ) : (
          <Input
            formik={formik}
            name='option_title'
            label='Option Title'
            required
          />
        )}
        {questionData?.question_type === 3 && (
          <SelectBox
            list={ehaCheckList.multipleDropdownOptions}
            formik={formik}
            name={`type`}
            value={formik?.values?.type}
            label='Select Dropdown'
            optionKey='name'
            mb={'0'}
            required
          />
        )}

        {!_isEmpty(optionList) && questionData?.question_type === 1 && (
          <SelectBox
            loading={optionLoading}
            list={optionList}
            formik={formik}
            name={`parent_id`}
            value={formik?.values?.parent_option_id}
            label='Parent Option'
            optionKey='option_title'
            mb={'0'}
          />
        )}
        <SelectBox
          list={ehaCheckList.riskLevelList}
          formik={formik}
          name={`risk_rating`}
          value={formik?.values?.risk_rating}
          label='Select Level'
          optionKey='name'
          mb={'0'}
          required
        />
        {(questionData?.ar?.type === 1 ||
          questionData?.ar?.type === 2 ||
          questionData?.ar?.type === 3) && (
          <TextFormatter formik={formik} name='message_add' label='Message' />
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
              router.push(
                `${ORG_ROUTE.EHA_SURVEY}/${surveyId}/questions/${questionId}/options`
              );
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddEHAQuestion, modulesAccess.eha, 'Hra');
