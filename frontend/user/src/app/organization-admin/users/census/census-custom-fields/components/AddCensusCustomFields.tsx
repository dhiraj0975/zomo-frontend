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
import { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import {
  createUpdateCensusField,
  getCensusField,
} from '@/redux/actions/oragnizationActions/users';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { setCustomCensusFieldListRefetch } from '@/redux/slices/organizationSlices/usersSlice';
import CheckBoxGroup from '@/components/CheckBox/groupButtons';
import _map from 'lodash/map';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { useRouter } from 'next/navigation';
import { useDispatch } from '@/redux/store';
import { useApiQueries } from '@/api';

interface AddCensusFieldProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
}

const AddActivityModal = ({
  title,
  editId,
  open,
  close,
}: PropsWithChildren<AddCensusFieldProps>) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();
  const router = useRouter();
  const dispatch = useDispatch();

  const addCustomFieldSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
  });

  const setDefaultData = async (editId: number) => {
    setLoading(true);
    const response = await getCensusField(getOneQuery, {
      id: editId,
      organization_id: user?.org_id,
    });

    if (response?.success) {
      formik.setValues({
        title: response?.data?.title,
        show_in_filter: response?.data?.show_in_filter,
        include_in_report: response?.data?.include_in_report,
      });
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultData(editId);
    }
  }, [editId]);

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      show_in_filter: 0,
      include_in_report: 0,
    },
    onSubmit: (values) => {
      handleAddUpdateCensusField(values);
    },
    validationSchema: addCustomFieldSchema,
  });

  const handleAddUpdateCensusField = async (values: any) => {
    setLoading(true);

    const payload = {
      id: editId || UNDEFINED,
      organization_id: user.org_id,
      title: values.title,
      show_in_filter: values.show_in_filter,
      include_in_report: values.include_in_report,
    };
    const res = await createUpdateCensusField(addUpdateQuery, payload, editId);
    if (res?.success) {
      successToast(res?.message);
      router.replace(ORG_ROUTE.CENSUS_CUSTOM_FIELDS);
      close();
      dispatch(setCustomCensusFieldListRefetch(true));
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const cenusAddSetting = [
    {
      key: 'show_in_filter',
      name: 'Show In Filter',
      isCheck: formik.values.show_in_filter,
    },
    {
      key: 'include_in_report',
      name: 'Include In Report',
      isCheck: formik.values.include_in_report,
    },
  ];

  return (
    <ModalStyled open={open} width={800} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Input formik={formik} name='title' label={'Title'} required />
        <CheckBoxGroup
          list={cenusAddSetting}
          onClick={(newList: any) => {
            _map(newList, (item: any) => {
              formik.setFieldValue(item.key, item.isCheck);
            });
          }}
          gap={'0'}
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
