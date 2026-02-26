'use client';

import Button from '@/components/Button';
import Input from '@/components/Input';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import ModalStyled from '@/components/Modal';
import SelectBox from '@/components/SelectBox';
import {
  addUpdateCovidAnswer,
  getCovidQuestionList,
  getOneCovidAnswer,
} from '@/redux/actions/oragnizationActions/covid';
import { useApiQueries } from '@/api';

interface AddAnswersProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, searchStr: string, limit: number) => void;
}

const AddAnswerModal = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: AddAnswersProps) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [queLoading, setQueLoading] = useState(false);
  const [questionList, setQuestionList] = useState<any>([]);

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');

  const validationSchema = Yup.object().shape({
    q_id: Yup.object().required('Question Is Required'),
    title: Yup.string().required('Answer Is Required'),
  });

  const formik = useFormik({
    initialValues: {
      q_id: NULL,
      title: EMPTY_STRING,
    },
    validationSchema,
    onSubmit: (values) => {
      handleAddUpdateAnswers(values);
    },
  });

  const handleAddUpdateAnswers = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      q_id: values.q_id?.id,
      title: values.title,
    };

    const res = await addUpdateCovidAnswer(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    getQuestions();
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneCovidAnswer(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data?.title);
      formik.setFieldValue('q_id', res?.data?.question);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getQuestions = async () => {
    setQueLoading(true);
    const res = await getCovidQuestionList(getListQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      setQuestionList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setQueLoading(false);
  };

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <SelectBox
          list={questionList}
          loading={queLoading}
          formik={formik}
          name={`q_id`}
          value={formik?.values?.q_id}
          label='Question'
          placeholder='Select Question'
          optionKey='title'
          mb={'0'}
          required
        />
        <Input formik={formik} name='title' label='Answer Title' required />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddAnswerModal;
