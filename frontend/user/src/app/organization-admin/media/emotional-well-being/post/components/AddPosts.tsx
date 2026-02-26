import Input from '@/components/Input';
import ModalStyled from '@/components/Modal';
import {
  BUTTON_TYPE,
  DOCUMENT_EXTENSIONS,
  EMPTY_STRING,
  LIMIT,
  NULL,
  UNDEFINED,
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
import FileUpload from '@/components/FileUplaod';
import { mediaCheckLists } from '@common/mocks/defaults';
import _isEmpty from 'lodash/isEmpty';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  AddUpdateEmotionalWellBeingPost,
  getEmotionalWellBeingCategoriseList,
  getEmotionalWellBeingSinglePost,
} from '@/redux/actions/oragnizationActions/Media';
import _find from 'lodash/find';
import moment from 'moment';
import HourPicker from '@/components/TimePicker/HourPicker';
import { addHttpURL } from '@common/helpers/defaults';
import { getTimeFormat } from '@common/helpers/date';
import { useSearchParams } from 'next/navigation';
import FocusError from '@/components/FocusError';
import { useApiQueries } from '@/api';

interface AddPostProps {
  title: string;
  editId?: number | null;
  open: boolean;
  close: () => void;
  refreshData: (page: number, search: string, limit: number) => void;
}

const AddPosts = ({
  title,
  editId,
  open,
  close,
  refreshData,
}: PropsWithChildren<AddPostProps>) => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [categoriesList, setCategoriesList] = useState([]);
  const [categoriesListLoading, setCategoriesListLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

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
      post: 1,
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

  const addPostSchema = Yup.object().shape({
    cat_id: Yup.object().required('Category Is Required'),
    title: Yup.string().required('Title is required'),
    display_area: Yup.string().when('display_type', (condition, schema) =>
      condition[0] === 1
        ? schema.required('Video Link Is Required')
        : schema.notRequired()
    ),
    display_img: Yup.mixed().when('display_type', (condition, schema) =>
      condition[0] === 2
        ? schema.required('Attachment Is Required')
        : schema.notRequired()
    ),
    time: Yup.date().typeError('Invalid Time Format').nullable(),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      cat_id: NULL,
      display_type: 0,
      short_desc: EMPTY_STRING,
      more_desc: EMPTY_STRING,
      post_img: NULL,
      display_area: NULL,
      display_img: NULL,
      time: NULL,
      link_title: EMPTY_STRING,
    },
    onSubmit: (values) => {
      handleContentSubmit(values);
    },
    validationSchema: addPostSchema,
  });

  const handleContentSubmit = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', editId.toString());
    }
    formData.append('org_id', user.org_id.toString());
    formData.append('title', values.title);
    formData.append('cat_id', values.cat_id?.id);
    formData.append('display_type', values.display_type);
    formData.append('short_desc', values.short_desc || EMPTY_STRING);
    formData.append('more_desc', values.more_desc || EMPTY_STRING);
    if (values.display_type === 0) {
      formData.append('display_area', values.display_area || EMPTY_STRING);
      formData.append('link_title', values.link_title || EMPTY_STRING);
    }
    if (values.display_type === 1) {
      formData.append('display_area', values.display_area || EMPTY_STRING);
    }
    if (values.display_type === 2) {
      if (values.display_img?.file) {
        formData.append(
          'display_area',
          values?.display_img?.file || EMPTY_STRING
        );
      }
    }
    if (!values?.post_img) {
      formData.append('post_img', EMPTY_STRING);
    } else {
      values.post_img?.file &&
        formData.append('post_img', values.post_img?.file);
    }
    values.time && formData.append('time', getTimeFormat(values.time, 'HH:mm'));

    const res = await AddUpdateEmotionalWellBeingPost(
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
    const res = await getEmotionalWellBeingSinglePost(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data.title || EMPTY_STRING);

      formik.setFieldValue(
        'cat_id',
        _find(categoriesList, (o) => o.id === res?.data.cat_id)
      );
      formik.setFieldValue('short_desc', res?.data.short_desc || EMPTY_STRING);
      formik.setFieldValue('more_desc', res?.data.more_desc || EMPTY_STRING);
      formik.setFieldValue('display_type', res?.data.display_type);
      if (res?.data.display_type === 0) {
        formik.setFieldValue('display_area', res?.data.display_area);
        formik.setFieldValue('link_title', res?.data.link_title);
      }
      if (res?.data.display_type === 1) {
        formik.setFieldValue('display_area', res?.data.display_area);
      }
      if (res?.data.display_type === 2) {
        formik.setFieldValue('display_img', {
          file: NULL,
          fileView: res?.data.display_area,
        });
      }
      formik.setFieldValue('post_img', {
        file: NULL,
        fileView: res?.data.post_img,
      });
      formik.setFieldValue(
        'time',
        res?.data.time ? moment(res?.data.time, 'HH:mm') : NULL
      );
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
          name={`cat_id`}
          value={formik?.values?.cat_id}
          loading={categoriesListLoading}
          label='Select Categories'
          optionKey='category_name'
          mb={'0'}
          required
        />
        <Input
          formik={formik}
          name='title'
          label={'Title'}
          required
          maxLength={512}
        />

        <StyledDropZone
          width={'auto'}
          helperText={'JPG, JPEG or PNG (max. 2MB)'}
          uploadedFile={formik.values.post_img}
          accept={{
            'image/*': ['.png', '.jpg', '.jpeg'],
          }}
          errorMsg={
            'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
          }
          errorToastMsg={
            'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
          }
          uploadFile={(file: any) => formik.setFieldValue('post_img', file)}
          isDragActive={true}
          label={'Select Image'}
        />

        <TextFormatter
          formik={formik}
          name={`short_desc`}
          value={formik?.values?.short_desc}
          placeholder='Short Description'
          label='Short Description'
          width={'100%'}
        />

        <TextFormatter
          formik={formik}
          name={`more_desc`}
          value={formik?.values?.more_desc}
          placeholder='Long Description'
          label='Long Description'
          width={'100%'}
        />

        <RadioButton
          formik={formik}
          list={mediaCheckLists.displayTypeRadio}
          name='display_type'
          label={'Display Type'}
          size={'small'}
        />
        {formik.values.display_type === 0 && (
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <Input
              formik={formik}
              name='display_area'
              label={'Add Resource Link'}
              onBlur={() => {
                formik?.values?.display_area &&
                  formik.setFieldValue(
                    `display_area`,
                    addHttpURL(formik?.values?.display_area)
                  );
              }}
              maxLength={512}
            />
            <Input formik={formik} name='link_title' label={'Add Link Name'} />
          </Stack>
        )}
        {formik.values.display_type === 1 && (
          <Input
            formik={formik}
            name='display_area'
            label={'Add Video Link'}
            onBlur={() => {
              formik?.values?.display_area &&
                formik.setFieldValue(
                  `display_area`,
                  addHttpURL(formik?.values?.display_area)
                );
            }}
            maxLength={512}
            required
          />
        )}
        {formik.values.display_type === 2 && (
          <FileUpload
            label='Attach Document'
            uploadedFile={formik.values.display_img}
            uploadFile={(file: any) =>
              formik.setFieldValue('display_img', file)
            }
            helperText={'No file chosen'}
            accept={DOCUMENT_EXTENSIONS}
            maxSize={100}
            errorMsg={
              'Your selected attachment file type is not valid, Please select a .jpg, .jpeg, .png, .pdf, .docx, .doc, etc... file type.'
            }
            error={
              formik.touched?.display_img && formik.errors?.display_img
                ? formik.errors?.display_img
                : UNDEFINED
            }
            required
          />
        )}
        <HourPicker
          formik={formik}
          name='time'
          placeHolder={'hh:mm'}
          label='Workout Time'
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

export default AddPosts;
