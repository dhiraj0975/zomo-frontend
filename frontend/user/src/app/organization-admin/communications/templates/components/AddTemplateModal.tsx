import ModalStyled from '@/components/Modal';
import Stack from '@mui/material/Stack';
import { useEffect, useState } from 'react';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import { communicationCheckList } from '@common/mocks/communication';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import {
  addUpdateTemplate,
  getOneTemplate,
} from '@/redux/actions/oragnizationActions/communication';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import { useRouter } from 'next/navigation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useApiQueries } from '@/api';

interface AddTemplateProps {
  openModal: boolean;
  toggle: () => void;
  editId: number | null;
}

const AddTemplateModal = ({ openModal, toggle, editId }: AddTemplateProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const router = useRouter();

  const validationSchema = Yup.object().shape({
    subject: Yup.string().required('Title is required'),
    temp_type: Yup.object().required('Template Type is required'),
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      org_id: user.org_id,
      temp_type: values.temp_type?.['id'],
      subject: values.subject,
      details_type:
        values.temp_type?.['id'] === 4 ? values.details_type : UNDEFINED,
    };
    const res = await addUpdateTemplate(addUpdateQuery, payload, editId);

    if (res?.success === 1) {
      successToast(res?.message);

      router.push(`${ORG_ROUTE.TEMPLATE_SETUP}/${res?.data.id}`);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      subject: EMPTY_STRING,
      temp_type: NULL,
      details_type: communicationCheckList.incentiveDetailsRadio[0]?.value,
    },
    validationSchema: validationSchema,
    onSubmit: handleSubmit,
  });

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneTemplate(getOneQuery, { id: editId });

    if (res?.success === 1) {
      formik.setFieldValue('subject', res?.data.subject);
      formik.setFieldValue(
        'temp_type',
        _find(communicationCheckList.templateTypeList, {
          id: res?.data.temp_type,
        })
      );
      formik.setFieldValue('details_type', res?.data.details_type);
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

  const handleClose = () => {
    formik.resetForm();
    toggle();
  };

  return (
    <ModalStyled
      title={'Add Assets Item'}
      open={openModal}
      width={800}
      onClose={handleClose}
    >
      <Stack
        component={'form'}
        onSubmit={formik.handleSubmit}
        direction={'column'}
        gap={'16px'}
      >
        <Input formik={formik} name='subject' label='Template Title' required />
        <SelectBox
          list={communicationCheckList.templateTypeList}
          formik={formik}
          name={`temp_type`}
          value={formik?.values?.temp_type}
          label='Template Type'
          optionKey='name'
          mb={'0'}
          required
        />
        {formik?.values?.temp_type?.['id'] === 4 && (
          <RadioButton
            formik={formik}
            list={communicationCheckList.incentiveDetailsRadio}
            name='details_type'
            label={'Dtails Type'}
            size={'small'}
          />
        )}

        <Stack direction={'row'} flexWrap={'wrap'} gap={'14px'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            formik={formik}
            effect='progress'
            text='Next'
            width={119}
            mr={10}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={handleClose}
          />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddTemplateModal;
