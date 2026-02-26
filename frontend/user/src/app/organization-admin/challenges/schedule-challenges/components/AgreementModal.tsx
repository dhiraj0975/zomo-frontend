import ModalStyled from '@/components/Modal';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, UNDEFINED } from '@common/constants/defaults';
import { useFormik } from 'formik';
import TextFormatter from '@/components/TextFormatter';
import ControlledCheckbox from '@/components/CheckBox';
import {
  addUpdateAgreement,
  getOneScheduleChallenge,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import * as Yup from 'yup';
import useAuth from '@/contexts/useAuth';
import { useApiQueries } from '@/api';

interface AgreementModalProps {
  open: boolean;
  close: () => void;
  scheduleId: any;
}

const AgreementModal = ({ open, close, scheduleId }: AgreementModalProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [editId, setEditId] = useState(NULL);
  const formik = useFormik({
    initialValues: {
      agreement_text: '',
      status: 0,
      challenge_id: NULL,
    },
    validationSchema: Yup.object().shape({
      agreement_text: Yup.string().required('Agreement text is required'),
    }),
    onSubmit: (values) => {
      handleSubmit(values);
    },
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      schedule_id: scheduleId,
      challenge_id: values.challenge_id,
      agreement_text: values.agreement_text,
      status: values.status,
    };
    const res = await addUpdateAgreement(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (scheduleId) {
      setDefaultData(scheduleId);
    }
  }, [scheduleId]);

  const setDefaultData = async (id: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('challenge_id', res?.data?.challenge_id);
      if (res?.data?.agreement) {
        setEditId(res?.data?.agreement?.id);
        formik.setFieldValue(
          'agreement_text',
          res?.data?.agreement?.agreement_text
        );
        formik.setFieldValue('status', res?.data?.agreement?.status);
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled
      open={open}
      width={800}
      onClose={close}
      title={'Add Agreement'}
    >
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <TextFormatter
          formik={formik}
          name={`agreement_text`}
          value={formik?.values?.agreement_text}
          placeholder='Agreement Text'
          required
        />
        <ControlledCheckbox
          formik={formik}
          label='Please Check To Enable Agreement.'
          name='status'
          tooltip={false}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text={'Save'}
            formik={formik}
            effect='progress'
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AgreementModal;
