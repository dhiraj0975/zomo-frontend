// Libraries
import React, { PropsWithChildren, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';

// Common Components
import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import Button from '@/components/Button';

// Utils
import { BUTTON_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import { addUpdateClientManagementDepartment } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

interface AddDepartmentProps {
  organizationId: number | null;
  title: string;
  openModal: boolean;
  toggle: () => void;
  editId?: number | null;
  refresh: () => void;
}

const AddDepartment = ({
  organizationId,
  title,
  openModal,
  toggle,
  refresh,
}: PropsWithChildren<AddDepartmentProps>) => {
  const { addUpdateQuery } = useApiQueries();
  const { user } = useAuth();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);

  const addDepartmentSchema = Yup.object().shape({
    departmentName: Yup.string().required('Department Name is required'),
  });

  const formik = useFormik({
    initialValues: {
      departmentName: EMPTY_STRING,
      departmentDescription: EMPTY_STRING,
    },
    validationSchema: addDepartmentSchema,
    onSubmit: (values) => {
      if (loading) return;
      handleAddAndEditDepartment(values);
    },
  });

  const handleAddAndEditDepartment = async (values: any) => {
    setLoading(true);
    const payload = {
      company_id: organizationId,
      dept_name: values.departmentName.trim(),
      dept_desc: values.departmentDescription,
      assign_org: user.assign_org,
    };
    const response = await addUpdateClientManagementDepartment(
      addUpdateQuery,
      payload
    );
    if (response?.success) {
      successToast(response?.message);
      toggle();
      refresh();
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <ModalStyled open={openModal} width={800} onClose={toggle} title={title}>
      <Stack
        component='form'
        onSubmit={formik.handleSubmit}
        direction='column'
        gap='16px'
      >
        <Input
          formik={formik}
          name='departmentName'
          label='Department Name'
          required
        />
        <Input
          formik={formik}
          type='textarea'
          name='departmentDescription'
          label='Department Description'
          maxRows={5}
          height={150}
          multiline
        />
        <Stack direction='row' mt='8px' gap='14px' flexWrap='wrap'>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Save'
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={toggle} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddDepartment;
