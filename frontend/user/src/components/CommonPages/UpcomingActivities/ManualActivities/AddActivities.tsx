// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import Stack from '@mui/material/Stack';
import { useParams, useRouter } from 'next/navigation';
import { useFormik } from 'formik';
import moment from 'moment';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import DatePicker from '@/components/DatePicker';
import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import TextFormatter from '@/components/TextFormatter';
import DocumentModal from './DocumentModal';

// Contexts
import useAuth from '@/contexts/useAuth';

// Utils
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { addHttpURL } from '@common/helpers/defaults';
import { setDatePicker } from '@common/helpers/date';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { ApiCrudResponse } from '@common/types/defaults';
import {
  AddManualActivitiesProps,
  DisplayRadio,
  InitialValues,
  ManualActivitiesResponse,
} from '../types';

// Redux
import {
  addUpdateManualActivities,
  getOneManualActivity,
} from '@/redux/actions/oragnizationActions/upcomingActivities';

// API
import { useApiQueries } from '@/api';

const AddManualActivities = ({
  organizationId,
  pagePath,
}: AddManualActivitiesProps) => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();

  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? parseInt(id[0]) : NULL;

  const [loading, setLoading] = useState<boolean>(false);
  const [docModal, setDocModal] = useState<boolean>(false);
  const [orgId, setOrgId] = useState<number | null>(NULL);

  const displayRadio: DisplayRadio[] = [
    {
      name: 'Auto Removal date',
      value: 0,
    },
    {
      name: 'Date Range',
      value: 1,
    },
  ];

  const [initialValues, setInitialValues] = useState<InitialValues>({
    title: EMPTY_STRING,
    link: EMPTY_STRING,
    description: EMPTY_STRING,
    displayoption: displayRadio[0]?.value ?? 0,
    auto_remove_date: NULL,
    start_date: NULL,
    end_date: NULL,
  });

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    auto_remove_date: Yup.date().when('displayoption', (condition, schema) =>
      !condition[0] || condition[0] === 0
        ? schema.required('Automatic removal date is required.')
        : schema.notRequired()
    ),
    start_date: Yup.date().when('displayoption', (condition, schema) =>
      condition[0] === 1
        ? schema
            .required('Start date is required.')
            .test(
              'is-before-endDate',
              'Start date must be before end date',
              (value, context) => {
                const { end_date } = context.parent;
                if (end_date && value) {
                  return moment(value).isSameOrBefore(moment(end_date));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
    end_date: Yup.date().when('displayoption', (condition, schema) =>
      condition[0] === 1
        ? schema
            .required('End date is required.')
            .test(
              'is-after-startDate',
              'End date must be after start date',
              (value, context) => {
                const { start_date } = context.parent;
                if (start_date && value) {
                  return moment(value).isSameOrAfter(moment(start_date));
                }
                return true;
              }
            )
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues: initialValues,
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      handleAddUpdateQuickLinks(values);
    },
  });

  const handleAddUpdateQuickLinks = async (values: any) => {
    setLoading(true);

    const payload = {
      id: editId ? editId : UNDEFINED,
      org_id: organizationId || user.org_id,
      title: values?.title || EMPTY_STRING,
      link: values?.link || EMPTY_STRING,
      description: values?.description || EMPTY_STRING,
      displayoption: values?.displayoption,
      auto_remove_date:
        values?.displayoption === 0 && values?.auto_remove_date
          ? moment(values.auto_remove_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      start_date:
        values?.displayoption === 1 && values?.start_date
          ? moment(values.start_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
      end_date:
        values?.displayoption === 1 && values?.end_date
          ? moment(values.end_date).format(DATE_FORMATE.YYYY_MM_DD)
          : UNDEFINED,
    };

    const response: ApiCrudResponse = await addUpdateManualActivities(
      addUpdateQuery,
      payload,
      editId
    );
    if (response?.success === 1) {
      successToast(response.message);
      router.push(pagePath);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  const handleClose = () => {
    setDocModal(false);
    setOrgId(NULL);
  };

  const handleImportDocument = (document: any) => {
    formik.setFieldValue('title', document?.title);
    formik.setFieldValue('link', document?.link);
    formik.setFieldValue('description', document?.description);
    handleClose();
  };

  useEffect(() => {
    if (editId) {
      setDefaultValues(editId);
    }
  }, [editId]);

  const setDefaultValues = async (editId: number) => {
    setLoading(true);
    const response: ManualActivitiesResponse = await getOneManualActivity(
      getOneQuery,
      {
        id: editId,
        org_id: organizationId || user.org_id,
      }
    );
    if (response?.success === 1) {
      const newInitialValues: any = {
        title: response?.data?.title || EMPTY_STRING,
        link: response?.data?.link || EMPTY_STRING,
        description: response?.data?.description || EMPTY_STRING,
        displayoption:
          _find(
            displayRadio,
            (list) => list?.value === response?.data?.displayoption
          )?.value || displayRadio[0]?.value,
        auto_remove_date: setDatePicker(response?.data?.auto_remove_date),
        start_date: setDatePicker(response?.data?.start_date),
        end_date: setDatePicker(response?.data?.end_date),
      };
      setInitialValues(newInitialValues);
    } else {
      serverErrorToast(response);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      {docModal && (
        <DocumentModal
          title={'Document Link'}
          open={docModal}
          orgId={orgId}
          close={handleClose}
          setImportedDocument={handleImportDocument}
        />
      )}
      <PageContainer
        moduleTitle='Upcoming Activities'
        pageTitle='Add Manual Activity'
        plugin='Upcomingactivities'
      >
        <Stack
          component={'form'}
          onSubmit={formik.handleSubmit}
          direction={'column'}
          gap={'16px'}
        >
          <Input formik={formik} name='title' label='Title' required />
          {!editId && (
            <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.BUTTON}
                text='Internal Documents'
                minwidth={'fit-content'}
                onClick={() => {
                  setDocModal(true);
                  setOrgId(organizationId || user.org_id);
                }}
              />
              <Button
                type={BUTTON_TYPE.BUTTON}
                text='Public Documents'
                minwidth={'fit-content'}
                onClick={() => {
                  setDocModal(true);
                }}
              />
            </Stack>
          )}
          <TextFormatter
            formik={formik}
            name={`description`}
            value={formik?.values?.description}
            placeholder='Description'
            label='Description'
          />
          <Input
            formik={formik}
            name='link'
            label='Link'
            onBlur={() =>
              formik.setFieldValue('link', addHttpURL(formik?.values?.link))
            }
          />
          <Fragment>
            <RadioButton
              formik={formik}
              list={displayRadio}
              label={'Display Option'}
              name={`displayoption`}
              size={'small'}
              rowDirection={true}
            />
            {formik?.values?.displayoption === 1 ? (
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                <DatePicker
                  formik={formik}
                  name={`start_date`}
                  value={formik?.values?.start_date}
                  label='Start Date'
                  disablePast
                  required
                />
                <DatePicker
                  formik={formik}
                  name={`end_date`}
                  value={formik?.values?.end_date}
                  label='End Date'
                  minDate={formik?.values?.start_date}
                  disablePast
                  required
                />
              </Stack>
            ) : (
              <DatePicker
                formik={formik}
                name={`auto_remove_date`}
                value={formik?.values?.auto_remove_date}
                label='Automatic Removal Date'
                disablePast
                required
              />
            )}
          </Fragment>
          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text={editId ? 'Update' : 'Save'}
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

export default AddManualActivities;
