'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import {
  BUTTON_TYPE,
  DOCUMENT_EXTENSIONS,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import useLangTranslation from '@/contexts/useLangTranslation';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _find from 'lodash/find';
import {
  addUpdateDocument,
  getOneDocument,
} from '@/redux/actions/oragnizationActions/documents';
import FileUpload from '@/components/FileUplaod';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const AddQuicklinks = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Documents'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const is_login = [
    {
      name: 'Allow users that are logged in for this organization',
      value: 1,
    },
    {
      name: 'Allow anyone (Open to anyone on the internet)',
      value: 0,
    },
  ];

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    doc_name: Yup.object().required('Document is required'),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      doc_name: NULL,
      description: EMPTY_STRING,
      is_login: is_login[0]?.value,
      is_global: 0,
    },
    validationSchema,
    onSubmit: (values) => {
      handleAddUpdateDocuments(values);
    },
  });

  const handleAddUpdateDocuments = async (values: any) => {
    setLoading(true);

    const formData = new FormData();
    if (values.doc_name?.file) {
      formData.append('doc_name', values.doc_name.file);
    }
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    formData.append('organization_id', user.org_id);
    formData.append('title', values.title);
    formData.append('is_login', values.is_login);
    formData.append('description', values.description);
    formData.append('is_global', values.is_global);

    const res = await addUpdateDocument(addUpdateQuery, formData, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.ORG_DOCUMENTS);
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

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const res = await getOneDocument(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data?.title);
      formik.setFieldValue('is_login', res?.data?.is_login);
      formik.setFieldValue('description', res?.data?.description);

      formik.setFieldValue(
        'doc_name',
        res?.data.doc_name
          ? {
              file: NULL,
              fileView: res?.data.doc_name,
            }
          : NULL
      );
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Documents'
        pageTitle='Add Document'
        plugin='Documentmanagement'
      >
        <Stack
          component={'form'}
          onSubmit={formik.handleSubmit}
          direction={'column'}
          gap={'16px'}
        >
          <Input formik={formik} name='title' label='Title' required />
          <TextFormatter
            formik={formik}
            name={`description`}
            value={formik?.values?.description}
            placeholder='Description'
            label='Description'
          />
          <FileUpload
            label='Attach Document'
            uploadedFile={formik.values.doc_name}
            uploadFile={(file: any) => formik.setFieldValue('doc_name', file)}
            helperText={'No file chosen'}
            accept={DOCUMENT_EXTENSIONS}
            required
            maxSize={100}
            errorMsg={
              'Your selected attachment file type is not valid, Please select a .jpg, .jpeg, .png, .pdf, .docx, .doc, etc... file type.'
            }
            error={
              formik.touched.doc_name && formik.errors.doc_name
                ? formik.errors.doc_name
                : UNDEFINED
            }
          />
          <RadioButton
            formik={formik}
            list={is_login}
            name='is_login'
            label='Select Access'
            size={'small'}
            row={false}
          />

          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text='Upload'
              width={119}
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(ORG_ROUTE.ORG_DOCUMENTS);
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(AddQuicklinks, modulesAccess.documents.document);
