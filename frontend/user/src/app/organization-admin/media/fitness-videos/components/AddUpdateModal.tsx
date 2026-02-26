import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import { BUTTON_TYPE, EMPTY_STRING } from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import { Fragment, PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { getSingleFitness } from '@/redux/actions/oragnizationActions/Media';
import { useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import useAuth from '@/contexts/useAuth';
import { getUpdatedFields } from '@common/helpers/defaults';
import { useApiQueries } from '@/api';

interface AddCategoriesProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  handleSubmit: (values: any) => void;
  type: string;
  recordLoading: boolean;
}

const AddUpdateModal = ({
  title,
  editId,
  open,
  close,
  handleSubmit,
  type,
  recordLoading,
}: PropsWithChildren<AddCategoriesProps>) => {
  const { getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>(
    type === 'instructor'
      ? {
          first_name: EMPTY_STRING,
          last_name: EMPTY_STRING,
        }
      : { name: EMPTY_STRING }
  );
  const serverErrorToast = useServerToast();

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const addCustomFieldSchema =
    type === 'instructor'
      ? Yup.object().shape({
          first_name: Yup.string().required('First Name Is Required'),
          last_name: Yup.string().required('Last Name Is Required'),
        })
      : Yup.object().shape({
          name: Yup.string().required('This Field Is Required'),
        });

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    onSubmit: (values) => {
      if (recordLoading) {
        return;
      }
      const updatedValues = getUpdatedFields(initialValues, values);
      handleSubmit(updatedValues);
    },
    validationSchema: addCustomFieldSchema,
  });

  const setDefaultData = async (editId: number) => {
    setLoading(true);
    const res = await getSingleFitness(
      getOneQuery,
      { id: editId, org_id: user?.org_id },
      type
    );
    if (res?.success === 1) {
      if (type === 'instructor') {
        setInitialValues({
          first_name: res?.data?.first_name || EMPTY_STRING,
          last_name: res?.data?.last_name || EMPTY_STRING,
        });
      } else {
        setInitialValues({
          name: res?.data?.name || EMPTY_STRING,
        });
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled open={open} width={1000} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        {type === 'instructor' ? (
          <Fragment>
            <Input
              formik={formik}
              name='first_name'
              label={'First Name'}
              required
            />
            <Input
              formik={formik}
              name='last_name'
              label={'Last Name'}
              required
            />
          </Fragment>
        ) : (
          <Input
            formik={formik}
            name='name'
            label={type === 'duration-range' ? 'Enter Duration' : 'Name'}
            required
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || recordLoading}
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

export default AddUpdateModal;
