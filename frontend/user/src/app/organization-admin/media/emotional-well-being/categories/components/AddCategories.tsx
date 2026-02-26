import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import Stack from '@mui/material/Stack';
import Button from '@/components/Button';
import { useFormik } from 'formik';
import { PropsWithChildren, useEffect, useState } from 'react';
import * as Yup from 'yup';
import TextFormatter from '@/components/TextFormatter';
import RadioButton from '@/components/RadioButton';
import SelectBox from '@/components/SelectBox';
import StyledDropZone from '@/components/DropZone';
import { mediaCheckLists } from '@common/mocks/defaults';
import {
  AddUpdateEmotionalWellBeingCategories,
  getEmotionalWellBeingCategoriseList,
  getEmotionalWellBeingSingleCategories,
} from '@/redux/actions/oragnizationActions/Media';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _find from 'lodash/find';
import { useSearchParams } from 'next/navigation';
import FocusError from '@/components/FocusError';
import { useApiQueries } from '@/api';

interface AddCategoriesProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, search: string, limit: number) => void;
}

const AddCategories = ({
  title,
  editId,
  open,
  refreshData,
  close,
}: PropsWithChildren<AddCategoriesProps>) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [categoriesList, setCategoriesList] = useState([]);
  const [categoriesListLoading, setCategoriesListLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [layoutType, setLayoutType] = useState(mediaCheckLists.LayoutTypeRadio);

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  useEffect(() => {
    getSingleCategoriesList();
  }, []);

  const getSingleCategoriesList = async () => {
    setCategoriesListLoading(true);
    const res = await getEmotionalWellBeingCategoriseList(getListQuery, {
      org_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setCategoriesList(res?.data);
      if (editId) {
        setDefaultData(editId, res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setCategoriesListLoading(false);
  };

  const addCustomFieldSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      parent_id: NULL,
      layout_type: 0,
      description: EMPTY_STRING,
      img: NULL,
    },
    onSubmit: (values) => {
      handleCategoriesSubmit(values);
    },
    validationSchema: addCustomFieldSchema,
  });

  const handleCategoriesSubmit = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', editId.toString());
    }
    formData.append('org_id', user.org_id.toString());
    formData.append('title', values.title);
    formData.append('parent_id', values.parent_id?.id || 0);
    formData.append(
      'layout_type',
      values.parent_id?.layout_type || values.layout_type
    );
    if (values.description !== '') {
      formData.append('description', values.description || EMPTY_STRING);
    }
    if (!values.img) {
      formData.append('img', EMPTY_STRING);
    } else {
      values.img?.file && formData.append('img', values.img?.file);
    }

    const res = await AddUpdateEmotionalWellBeingCategories(
      addUpdateQuery,
      formData,
      editId
    );
    if (res?.success === 1) {
      successToast(res?.message);
      refreshData(currentPage, searchStr, currentLimit);
      close();
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const setDefaultData = async (editId: number, categoriesList: any) => {
    setLoading(true);
    const res = await getEmotionalWellBeingSingleCategories(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data.title || EMPTY_STRING);
      formik.setFieldValue(
        'parent_id',
        _find(categoriesList, (o: any) => o.id === res?.data.parent_id) || NULL
      );
      formik.setFieldValue('layout_type', res?.data.layout_type);
      if (res?.data.layout_type === 3) {
        setLayoutType([{ value: 3, name: 'Sheet Layout' }]);
      }
      formik.setFieldValue('description', res?.data.description);
      formik.setFieldValue('img', { file: null, fileView: res?.data.img });
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <ModalStyled open={open} width={1000} onClose={close} title={title}>
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <FocusError formik={formik} />
        <SelectBox
          list={categoriesList}
          formik={formik}
          name={`parent_id`}
          value={formik?.values?.parent_id}
          loading={categoriesListLoading}
          label='Select Parent Id'
          optionKey='title'
          mb={'0'}
        />
        {formik.values.parent_id === NULL && (
          <RadioButton
            formik={formik}
            list={layoutType}
            name='layout_type'
            label={'Select Layout'}
            size={'small'}
          />
        )}
        <Input
          formik={formik}
          name='title'
          label={'Title'}
          required
          maxLength={512}
        />
        <TextFormatter
          formik={formik}
          name={`description`}
          value={formik?.values?.description}
          placeholder='Description'
          label='Description'
        />
        <StyledDropZone
          label={'Attach Image'}
          width={'auto'}
          helperText={'JPG, JPEG or PNG (max. 2MB)'}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          errorMsg={
            'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
          uploadedFile={formik.values.img}
          uploadFile={(file: any) => formik.setFieldValue('img', file)}
          isDragActive={true}
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={categoriesListLoading || loading}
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

export default AddCategories;
