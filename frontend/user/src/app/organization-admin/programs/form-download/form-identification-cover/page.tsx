'use client';

import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addUpdateHealthInstruction,
  getHealthInstructionData,
} from '@/redux/actions/oragnizationActions/programs';
import useAuth from '@/contexts/useAuth';
import TextFormatter from '@/components/TextFormatter';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useRouter } from 'next/navigation';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const FormIdentificationCovers = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<any>(NULL);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const warningToast = useErrorToast('warning');

  const handleSubmit = async (values: any) => {
    const payload = {
      id: editId || UNDEFINED,
      form_type: 'IdentificationCover',
      company_id: user.org_id,
      identification_cover: values.identification_cover,
    };
    const res = await addUpdateHealthInstruction(
      addUpdateQuery,
      payload,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
    } else {
      serverErrorToast(res);
    }
  };

  const formik = useFormik({
    initialValues: {
      identification_cover: EMPTY_STRING,
    },
    onSubmit: handleSubmit,
  });

  useEffect(() => {
    setDefaultData();
  }, []);

  const setDefaultData = async () => {
    setLoading(true);
    const res = await getHealthInstructionData(getOneQuery, {
      company_id: user.org_id,
      form_type: 'IdentificationCover',
    });
    if (res?.success === 1) {
      if (!res?.data) {
        warningToast(
          'You cannot view Indentification Cover until you complete Form Instructions'
        );
        router.push(ORG_ROUTE.MANAGE_PROGRAMS);
      }
      if (res?.data) {
        setEditId(res?.data?.id);
        formik.setValues({
          identification_cover:
            res?.data?.IdentificationCover?.identification_cover ||
            EMPTY_STRING,
        });
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Stack
      component={'form'}
      onSubmit={formik.handleSubmit}
      direction={'column'}
      gap={'24px'}
    >
      <TextFormatter
        formik={formik}
        name='identification_cover'
        height={300}
        placeholder='Cover Page Text'
        label='Cover Page Text'
      />
      <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
        <Button
          type={BUTTON_TYPE.SUBMIT}
          loading={loading}
          text={'Save Changes'}
          effect='progress'
          width={'fit-content'}
        />
        <Button
          className='outline-primary'
          text='Cancel'
          onClick={() => {
            router.push(ORG_ROUTE.DASHBOARD);
          }}
        />
      </Stack>
    </Stack>
  );
};

export default WithRole(FormIdentificationCovers, modulesAccess.programs);
