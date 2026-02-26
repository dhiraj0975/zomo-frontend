import TextFieldStyled from '@/components/Input';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import React, { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import SelectBox from '@/components/SelectBox';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  AddEditActvity,
  getCategoriesData,
  singleActivityData,
} from '@/redux/actions/oragnizationActions/forms';
import useAuth from '@/contexts/useAuth';
import _find from 'lodash/find';
import { useSearchParams } from 'next/navigation';
import { useApiQueries } from '@/api';

interface AddDepartmentProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, filter: any, limit: number) => void;
}

const AddActivityModal = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: PropsWithChildren<AddDepartmentProps>) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [categoriesList, setCategoriesList] = useState([]);
  const [categoriesListLoading, setCategoriesListLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');
  const searchBy: any = searchParams.get('search_by');

  const validationSchema = Yup.object().shape({
    activityTitle: Yup.string().required('Activity Title is required'),
    activityType: Yup.object().required('Activity Type is required'),
  });

  const formik = useFormik({
    initialValues: {
      activityTitle: EMPTY_STRING,
      activityType: NULL,
    },
    onSubmit: (values) => {
      const payload = {
        id: editId ? editId : UNDEFINED,
        accebility: user.org_id,
        activity_name: values.activityTitle,
        category_id: values?.activityType?.['id'],
        activity_display: editId ? UNDEFINED : 0,
        enable_reimbursement: 0,
        enable_activity_tracker: 1,
      };
      addAndUpdateActivity(payload, editId);
    },
    validationSchema,
  });

  const addAndUpdateActivity = async (payload: any, id: any) => {
    setLoading(true);

    const res = await AddEditActvity(addUpdateQuery, payload, id);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, { searchStr, searchBy }, currentLimit);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getCategoriesList = async () => {
    setCategoriesListLoading(true);
    const res = await getCategoriesData(getListQuery, {
      order: 'ASC',
      order_by: 'id',
      status: 1,
    });
    if (res?.success === 1) {
      setCategoriesList(res?.data);
      formik.setFieldValue(
        'activityType',
        _find(res?.data, (list: any) => list.id === 40) || NULL
      );
    } else {
      serverErrorToast(res);
    }
    setCategoriesListLoading(false);
  };

  useEffect(() => {
    getCategoriesList();
  }, []);

  const singleActivityDataForUpdate = async (id: any) => {
    setLoading(true);
    const res = await singleActivityData(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('activityTitle', res?.data?.activity_name);
      formik.setFieldValue('activityType', res?.data?.category);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      singleActivityDataForUpdate(editId);
    }
  }, [editId]);

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <TextFieldStyled formik={formik} name='activityTitle' label={'Title'} />
        <SelectBox
          list={categoriesList}
          formik={formik}
          name={`activityType`}
          value={formik?.values?.activityType}
          loading={categoriesListLoading}
          label='Activity Type'
          optionKey='category_name'
          mb={'0'}
          required
          disableClearable
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text={editId ? 'Update' : 'Save'}
          />
          <Button className='outline-primary' text={'Cancel'} onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddActivityModal;
