'use client';

import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  addUpdateSurveyQuestion,
  getSurveyQuestion,
} from '@/redux/actions/oragnizationActions/users';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _size from 'lodash/size';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { RootState, useSelector } from '@/redux/store';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';

const AddQuestions = () => {
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { tableFilter } = useSelector((state: RootState) => state.commonSlice);

  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { survey_id, id } = useParams<{
    survey_id: string;
    id: string[];
  }>();
  const { user } = useAuth();
  const editId = _size(id) > 0 ? parseInt(id[0] ?? '') : NULL;
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const router = useRouter();

  const answerTypeRadio = [
    {
      name: 'Radio',
      value: 0,
    },
    {
      name: 'Checkbox',
      value: 1,
    },
  ];

  const validationSchema = Yup.object({
    title: Yup.string().required('Question is Required'),
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      ans_option_type: answerTypeRadio[0]?.value,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      handleAddUpdateSurvey(values);
    },
  });

  const handleAddUpdateSurvey = async (values: any) => {
    setLoading(true);
    const payload = {
      ...values,
      id: editId || UNDEFINED,
      popup_id: parseInt(survey_id),
      org_id: user?.org_id,
    };

    const res = await addUpdateSurveyQuestion(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(`${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions`);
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
    const response = await getSurveyQuestion(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (response?.success === 1) {
      const data = response?.data;
      formik.setFieldValue('title', data.title);
      formik.setFieldValue('ans_option_type', data.ans_option_type);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle={'Survey Popup'}
      pageTitle={
        id ? 'Edit Survey Popup Question' : 'New Survey Popup Question'
      }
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
        <Input formik={formik} name='title' label='Enter A Question' required />
        <RadioButton
          formik={formik}
          list={answerTypeRadio}
          name='ans_option_type'
          label='Select Answer Option Type'
          size={'small'}
        />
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
                `${ORG_ROUTE.SURVEY_POPUP}/${survey_id}/manage-questions`
              );
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddQuestions, modulesAccess.users.surveyPopup);
