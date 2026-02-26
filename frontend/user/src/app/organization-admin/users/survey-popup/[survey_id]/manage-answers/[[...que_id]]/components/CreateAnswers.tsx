import PageContainer from '@/components/Container/pageContainer';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import _size from 'lodash/size';
import _map from 'lodash/map';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import {
  addUpdateSurveyAns,
  getSurveyAns,
} from '@/redux/actions/oragnizationActions/users';
import { useApiQueries } from '@/api';
import { RootState, useSelector } from '@/redux/store';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const CreateAnswers = ({ refreshData }: any) => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { user } = useAuth();
  const { survey_id, que_id } = useParams<any>();
  const question_id = _size(que_id) > 0 ? parseInt(que_id[0]) : NULL;
  const answer_id = _size(que_id) > 1 ? parseInt(que_id[1]) : NULL;
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  const possibleTypeRadio = [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ];

  const validationSchema = Yup.object({
    title: Yup.string().required('Answer is Required'),
    correct_ans: Yup.number().required('Correct Answer is Required'),
    status: Yup.number().required('Status is Required'),
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      correct_ans: 0,
      status: 1,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleAddUpdateSurveyAns(values);
    },
  });

  const handleAddUpdateSurveyAns = async (values: any) => {
    setLoading(true);
    const payload = {
      ...values,
      id: answer_id || UNDEFINED,
      q_id: question_id,
      org_id: user?.org_id,
    };

    const res = await addUpdateSurveyAns(addUpdateQuery, payload, answer_id);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    if (answer_id) {
      router.replace(
        `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${question_id}`
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    if (answer_id) {
      setDefaultValues(answer_id);
    }
  }, [answer_id]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getSurveyAns(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      const data = res?.data;
      formik.setFieldValue('title', data.title);
      formik.setFieldValue('correct_ans', data.correct_ans);
      formik.setFieldValue('status', data.status);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle={'Survey Popup'}
      pageTitle={'New Survey Popup Answers'}
      startIcon={
        <IconButtonStyled
          onClick={() => {
            router.push(
              `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions/${
                tableFilter.surveyManageQuestions || EMPTY_STRING
              }`
            );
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
        <Input formik={formik} name='title' label='Title' required />
        <RadioButton
          formik={formik}
          list={possibleTypeRadio}
          name='correct_ans'
          label='Correct Answer'
          size={'small'}
          required
        />
        <RadioButton
          formik={formik}
          list={possibleTypeRadio}
          name='status'
          label='Status'
          size={'small'}
          required
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={answer_id ? 'Update' : 'Save'}
          />
          {answer_id && (
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(
                  `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-answers/${question_id}`
                );
              }}
            />
          )}
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default CreateAnswers;
