import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import React, { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addUpdateOrganizationDepartment,
  getSingleDepartment,
} from '@/redux/actions/oragnizationActions/organization';
import useAuth from '@/contexts/useAuth';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useDispatch } from '@/redux/store';
import { setOrgDepartmentsListRefetch } from '@/redux/slices/organizationSlices/organizationSlice';
import { useApiQueries } from '@/api';

interface AddDepartmentProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
}

const AddDepartment = ({
  title,
  editId,
  open,
  close,
}: PropsWithChildren<AddDepartmentProps>) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch();

  const addDepartmentSchema = Yup.object().shape({
    departmentName: Yup.string().required('Department Name is required'),
  });

  useEffect(() => {
    const EditData = async (editId: number) => {
      const response = await getSingleDepartment(getOneQuery, {
        id: editId,
        company_id: user?.org_id,
      });

      if (response?.success) {
        formik.setValues({
          departmentName: response?.data?.dept_name,
          departmentDescription: response?.data?.dept_desc,
        });
      } else {
        serverErrorToast(response);
      }
    };
    if (editId) {
      EditData(editId);
    }
  }, [editId]);

  const formik = useFormik({
    initialValues: {
      departmentName: EMPTY_STRING,
      departmentDescription: EMPTY_STRING,
    },
    onSubmit: (values) => {
      if (loading) return;
      handleAddAndEditDepartment(values);
    },
    validationSchema: addDepartmentSchema,
  });

  const handleAddAndEditDepartment = async (values: any) => {
    setLoading(true);

    const payload = {
      id: editId || UNDEFINED,
      company_id: user.org_id,
      dept_name: values.departmentName.trim(),
      dept_desc: values.departmentDescription,
    };
    const res = await addUpdateOrganizationDepartment(
      addUpdateQuery,
      payload,
      editId
    );

    if (res?.success) {
      setLoading(false);
      successToast(res?.message);
      router.replace(ORG_ROUTE.DEPARTMENT);
      close();
      dispatch(setOrgDepartmentsListRefetch(true));
    } else {
      setLoading(false);
      serverErrorToast(res);
    }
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
          required
          name='departmentName'
          label={'Department Name'}
        />
        <Input
          formik={formik}
          type='textarea'
          name='departmentDescription'
          label={'Department Description'}
          maxRows={5}
          height={150}
          multiline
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
          <Button className='outline-primary' text={'Cancel'} onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddDepartment;
