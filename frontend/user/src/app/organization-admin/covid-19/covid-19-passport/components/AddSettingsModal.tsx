'use client';

import Button from '@/components/Button';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import ModalStyled from '@/components/Modal';
import TextFormatter from '@/components/TextFormatter';
import RadioButton from '@/components/RadioButton';
import {
  addUpdateCovidPassportSettings,
  covidPassportSettings,
} from '@/redux/actions/oragnizationActions/covid';
import { useApiQueries } from '@/api';

interface AddSettingsProps {
  title: string;
  open: boolean;
  close: () => void;
  refreshData: () => void;
}

const AddSettingsModal = ({
  title,
  open,
  close,
  refreshData,
}: AddSettingsProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [editId, setEditId] = useState(NULL);

  const approvalType = [
    { value: 0, name: 'Auto' },
    { value: 1, name: 'Manual' },
  ];

  const formik = useFormik({
    initialValues: {
      approval_status: approvalType[0]?.value,
      description: EMPTY_STRING,
    },
    onSubmit: (values) => {
      handleAddUpdateEventCategory(values);
    },
  });

  const handleAddUpdateEventCategory = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      approval_status: values.approval_status,
      description: values.description,
    };

    const res = await addUpdateCovidPassportSettings(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData();
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    setDefaultValues();
  }, []);

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await covidPassportSettings(getOneQuery, {
      org_id: user.org_id,
    });
    if (res?.success === 1) {
      setEditId(res?.data?.id);
      formik.setFieldValue('approval_status', res?.data?.approval_status);
      formik.setFieldValue('description', res?.data?.description);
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
        <RadioButton
          formik={formik}
          list={approvalType}
          name='approval_status'
          label='Approval Process'
          size={'small'}
          loading={loading}
        />
        <TextFormatter
          formik={formik}
          name={`description`}
          value={formik?.values?.description}
          placeholder='Description'
          label='Description'
          loading={loading}
        />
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

export default AddSettingsModal;
