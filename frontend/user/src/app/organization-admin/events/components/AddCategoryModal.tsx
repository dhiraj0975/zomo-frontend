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
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import ModalStyled from '@/components/Modal';
import {
  addUpdateEventCategory,
  getOneEventCategory,
} from '@/redux/actions/oragnizationActions/Events';
import { useApiQueries } from '@/api';

interface AddCategoryProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, limit: number) => void;
}

const AddCategoryModal = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: AddCategoryProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const validationSchema = Yup.object().shape({
    category_name: Yup.string().required('Category Name Is Required'),
  });

  const formik = useFormik({
    initialValues: {
      category_name: EMPTY_STRING,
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
      c_companies_id: user.org_id,
      category_name: values.category_name,
    };

    const res = await addUpdateEventCategory(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, currentLimit);
      close();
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
    const res = await getOneEventCategory(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('category_name', res?.data?.category_name);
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
        <Input
          formik={formik}
          name='category_name'
          label='Category Name'
          required
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddCategoryModal;
