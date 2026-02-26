'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _find from 'lodash/find';

// Common Components
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import TextFormatter from '@/components/TextFormatter';
import FileUpload from '@/components/FileUplaod';
import SelectBox from '@/components/SelectBox';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import { brokerAdminModulesAccess } from '@/utils/allowRoles';
import {
  BUTTON_TYPE,
  DOCUMENT_EXTENSIONS,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { ApiCrudResponse } from '@common/types/defaults';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import {
  AddFileProps,
  GetOneFileResponse,
  GetOneBrokersListResponse,
} from '../types';

// Redux
import {
  addUpdateFile,
  getOneFile,
} from '@/redux/actions/oragnizationActions/documents';
import { getBrokersList } from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';

const AddFile = ({ organizationId, pagePath }: AddFileProps) => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });

  const { addUpdateQuery, getOneQuery, getListQuery } = useApiQueries();

  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const showOrganizationDropDown = _includes(
    brokerAdminModulesAccess.programAdministration.documents.fileList.viewFiles,
    user?.role_id
  );

  const [loading, setLoading] = useState<boolean>(false);
  const [listingLoading, setListingLoading] = useState<boolean>(false);
  const [brokersList, setBrokersList] = useState<any[]>(EMPTY_ARRAY);

  const getBrokers = async () => {
    setListingLoading(true);
    const response: GetOneBrokersListResponse = await getBrokersList(
      getListQuery,
      {
        type: 'assignedorg',
      }
    );
    if (response?.success === 1) {
      setBrokersList(response?.data?.Company);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    file_name: Yup.object().when('editId', (condition, schema) =>
      condition[0] ? schema.notRequired() : schema.required('File is required')
    ),
  });

  const formik = useFormik({
    initialValues: {
      editId: editId,
      organizations: EMPTY_ARRAY,
      title: EMPTY_STRING,
      file_name: NULL,
      description: EMPTY_STRING,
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
    if (values.file_name?.file) {
      formData.append('file_name', values.file_name.file);
    }
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    if (showOrganizationDropDown) {
      formData.append(
        'organization_id',
        getMultipleSelectBoxIds(values?.organizations) || EMPTY_STRING
      );
    } else {
      formData.append('organization_id', organizationId || user.org_id);
    }
    formData.append('title', values.title);
    formData.append('description', values.description);
    const response: ApiCrudResponse = await addUpdateFile(
      addUpdateQuery,
      formData,
      editId
    );
    if (response?.success === 1) {
      successToast(response?.message);
      router.push(pagePath);
    } else {
      serverErrorToast(response);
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
    const response: GetOneFileResponse = await getOneFile(getOneQuery, {
      id: editId,
      org_id: user?.org_id,
    });
    if (response?.success === 1) {
      formik.setFieldValue('title', response?.data?.title);
      formik.setFieldValue('description', response?.data?.description);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      <PageContainer
        moduleTitle='Documents'
        pageTitle={editId ? 'Edit File' : 'Add File'}
        plugin='Documentmanagement'
      >
        <Stack
          component={'form'}
          onSubmit={formik.handleSubmit}
          direction={'column'}
          gap={'16px'}
        >
          {showOrganizationDropDown && (
            <SelectBox
              list={brokersList}
              formik={formik}
              name='organizations'
              label='Select Organizations'
              value={formik?.values?.organizations}
              onDropdownOpen={getBrokers}
              optionKey='name'
              loading={listingLoading}
              mb='0'
              multiple
            />
          )}
          <Input formik={formik} name='title' label='Title' required />
          <TextFormatter
            formik={formik}
            name={`description`}
            value={formik?.values?.description}
            placeholder='Description'
            label='Description'
          />
          {!editId && (
            <FileUpload
              label='Attach File'
              uploadedFile={formik.values.file_name}
              uploadFile={(file: any) =>
                formik.setFieldValue('file_name', file)
              }
              accept={DOCUMENT_EXTENSIONS}
              helperText={'No file chosen'}
              maxSize={100}
              errorMsg={
                'Your selected attachment file type is not valid, Please select a .jpg, .jpeg, .png, .pdf, .docx, .doc, etc... file type.'
              }
              error={
                formik.touched.file_name && formik.errors.file_name
                  ? formik.errors.file_name
                  : UNDEFINED
              }
            />
          )}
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
                router.push(pagePath);
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default AddFile;
