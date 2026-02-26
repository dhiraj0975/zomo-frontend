'use client';

import Button from '@/components/Button';
import ControlledCheckbox from '@/components/CheckBox';
import Input from '@/components/Input';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import SelectBox from '@/components/SelectBox';
import * as Yup from 'yup';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import ModalStyled from '@/components/Modal';
import {
  addUpdateQuickLinkFolder,
  getOneQuickLinkFolder,
} from '@/redux/actions/oragnizationActions/quicklink';
import { getHealthPlansList } from '@/redux/actions/oragnizationActions/users';
import { convertHealthPlansList } from '@common/helpers/defaults';
import { useApiQueries } from '@/api';

interface AddFolderProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, searchStr: string, limit: number) => void;
}

const AddFolderModal = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: AddFolderProps) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthPlanList, setHealthPlanList] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const searchStr: any = searchParams.get('search');

  const validationSchema = Yup.object().shape({
    folder_name: Yup.string().required('Title is required'),
  });

  const formik = useFormik({
    initialValues: {
      folder_name: EMPTY_STRING,
      usernotonhealthplan: 0,
      healthplanname: EMPTY_ARRAY,
    },
    validationSchema,
    onSubmit: (values) => {
      handleAddUpdateQuickLinks(values);
    },
  });

  const handleAddUpdateQuickLinks = async (values: any) => {
    setLoading(true);
    const payload = {
      id: editId || UNDEFINED,
      c_companies_id: user.org_id,
      folder_name: values.folder_name,
      usernotonhealthplan: values.usernotonhealthplan,
      healthplanname:
        values.usernotonhealthplan !== 1
          ? _map(values.healthplanname, (item) => item.name)
          : UNDEFINED,
      created_by: user.id,
    };

    const res = await addUpdateQuickLinkFolder(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const getHealthPlans = async () => {
    setHealthLoading(true);
    const res = await getHealthPlansList(getListQuery, {
      org_id: `${user.org_id}`,
      status: 1,
    });
    if (res?.success === 1) {
      setHealthPlanList(convertHealthPlansList(res?.data));
    } else {
      serverErrorToast(res);
    }
    setHealthLoading(false);
  };

  useEffect(() => {
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneQuickLinkFolder(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('folder_name', res?.data.folder_name);
      formik.setFieldValue(
        'usernotonhealthplan',
        res?.data.usernotonhealthplan
      );
      formik.setFieldValue(
        'healthplanname',
        convertHealthPlansList(res?.data?.healthplanname) || EMPTY_ARRAY
      );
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
        <Input formik={formik} name='folder_name' label='Title' required />
        <ControlledCheckbox
          formik={formik}
          name='usernotonhealthplan'
          label='Only for users that are not on a health plan.'
          tooltip={false}
        />
        {!formik.values?.usernotonhealthplan && (
          <SelectBox
            list={healthPlanList}
            onDropdownOpen={getHealthPlans}
            loading={healthLoading}
            formik={formik}
            name={`healthplanname`}
            value={formik?.values?.healthplanname}
            label='Select A Health Plan'
            optionKey='name'
            mb={'0'}
            multiple
            filterSelectedOptions
          />
        )}
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || healthLoading}
            text='Save Changes'
            formik={formik}
            effect='progress'
            width={119}
          />
          <Button className='outline-primary' text='Cancel' onClick={close} />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AddFolderModal;
