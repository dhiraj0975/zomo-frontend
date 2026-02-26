'use client';

import Button from '@/components/Button';
import Input from '@/components/Input';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import ModalStyled from '@/components/Modal';
import {
  addUpdateBannedWord,
  getOneBannedWord,
} from '@/redux/actions/oragnizationActions/chat';
import { useDispatch } from '@/redux/store';
import { setBannedWordPaginateRefetch } from '@/redux/slices/organizationSlices/chatSlice';
import { useApiQueries } from '@/api';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';

interface AddWordProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
}

const AddMoreWords = ({ title, editId, open, close }: AddWordProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    word: Yup.string().required('Word/Phrases is required'),
  });

  const formik = useFormik({
    initialValues: {
      word: EMPTY_STRING,
    },
    validationSchema,
    onSubmit: (values) => {
      handleAddUpdateEventCategory(values);
    },
  });

  const handleAddUpdateEventCategory = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      word: values.word,
    };

    const res = await addUpdateBannedWord(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      dispatch(setBannedWordPaginateRefetch(true));
      router.replace(ORG_ROUTE.BANNED_WORDS);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (open && editId) {
      setDefaultValues(editId);
    }
  }, [editId, open]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneBannedWord(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('word', res?.data?.word);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input formik={formik} name='word' label='Word/phrases' required />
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

export default AddMoreWords;
