'use client';

// Libraries
import React, { Fragment, useEffect, useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useParams, useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _size from 'lodash/size';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Button from '@/components/Button';
import ControlledCheckbox from '@/components/CheckBox';
import PageContainer from '@/components/Container/pageContainer';
import Input from '@/components/Input';
import RadioButton from '@/components/RadioButton';
import SelectBox from '@/components/SelectBox';
import DatePicker from '@/components/DatePicker';
import DocumentModal from './documentModal';

// Contexts
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';

// Utils
import {
  BUTTON_TYPE,
  DATE_FORMATE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
  UNDEFINED,
} from '@common/constants/defaults';
import { BROKER_ADMIN_ROUTE } from '@/utils/routeConstant';
import { organizationCheckList } from '@common/mocks/organizations';
import { eligibilityList } from '@common/mocks/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { convertHealthPlansList } from '@common/helpers/defaults';
import { getDateFormat, setDatePicker } from '@common/helpers/date';
import WithRole from '@/utils/withRole';
import { brokerAdminModulesAccess } from '@/utils/allowRoles';

// Redux
import { getHealthPlansList } from '@/redux/actions/oragnizationActions/users';
import {
  addUpdateQuickLink,
  getOneQuickLink,
  getQuickLinkFoldersList,
} from '@/redux/actions/oragnizationActions/quicklink';

// API
import { useApiQueries } from '@/api';

const AddQuicklinks = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'User'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();
  const { organizationId, id } = useParams<any>();
  const editId: number | any = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const [loading, setLoading] = useState(false);
  const [docModal, setDocModal] = useState(false);
  const [folderLoading, setFolderLoading] = useState(false);
  const [folderList, setFoldersList] = useState<any>([]);
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthPlanList, setHealthPlanList] = useState<any>([]);
  const [orgId, setOrgId] = useState<any>(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const isVideoRadio = [
    {
      name: 'Yes',
      value: 1,
    },
    {
      name: 'No',
      value: 0,
    },
  ];

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    link: Yup.string()
      .required('Link is required')
      .url('Please enter a valid URL'),
    eligibility: Yup.object().required('Eligibility is required'),
    fromdate: Yup.date()
      .typeError('Please enter a valid date in the format MM-DD-YYYY')
      .when('dispalybasedon', (condition, schema) =>
        condition[0] === 1 || condition[0] === 2
          ? schema
              .required('From Date is required')
              .test(
                'is-before-todate',
                'From date must be before to date',
                (value, context) => {
                  const { todate } = context.parent;
                  if (todate && value) {
                    return moment(value).isSameOrBefore(moment(todate));
                  }
                  return true;
                }
              )
          : schema.notRequired()
      ),
    todate: Yup.date()
      .typeError('Please enter a valid date in the format MM-DD-YYYY')
      .when('dispalybasedon', (condition, schema) =>
        condition[0] === 2
          ? schema
              .required('To Date is required')
              .test(
                'is-after-fromdate',
                'To date must be after from date',
                (value, context) => {
                  const { fromdate } = context.parent;
                  if (fromdate && value) {
                    return moment(value).isSameOrAfter(moment(fromdate));
                  }
                  return true;
                }
              )
          : schema.notRequired()
      ),
  });

  const formik = useFormik({
    initialValues: {
      title: EMPTY_STRING,
      link: EMPTY_STRING,
      is_video: isVideoRadio[1]?.value ?? 0,
      description: EMPTY_STRING,
      eligibility: eligibilityList[0],
      folder_id: NULL,
      usernotonhealthplan: 0,
      healthplanname: EMPTY_ARRAY,
      dispalybasedon:
        organizationCheckList?.dashboard?.displayBasedOn?.[0]?.value ?? 0,
      fromdate: NULL,
      todate: NULL,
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
      c_companies_id: organizationId,
      title: values.title,
      link: values.link,
      is_video: values.is_video,
      description: values.description,
      eligibility: values.eligibility?.id,
      folder_id: values.folder_id?.id || EMPTY_STRING,
      usernotonhealthplan: values.usernotonhealthplan,
      healthplanname:
        values.usernotonhealthplan !== 1
          ? _map(values.healthplanname, (item) => item.name)
          : UNDEFINED,
      dispalybasedon: values.dispalybasedon,
      fromdate:
        getDateFormat(values.fromdate, DATE_FORMATE.YYYY_MM_DD) || UNDEFINED,
      todate:
        getDateFormat(values.todate, DATE_FORMATE.YYYY_MM_DD) || UNDEFINED,
      created_by: user.id,
    };

    const res = await addUpdateQuickLink(addUpdateQuery, payload, editId);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(
        `${BROKER_ADMIN_ROUTE.QUICK_LINKS}/${organizationId}/manage-quicklinks`
      );
    } else {
      serverErrorToast(res);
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

  const getFoldersList = async () => {
    setFolderLoading(true);
    const res = await getQuickLinkFoldersList(getListQuery, {
      c_companies_id: organizationId,
      status: 1,
    });
    if (res?.success === 1) {
      setFoldersList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setFolderLoading(false);
  };

  const getHealthPlans = async () => {
    setHealthLoading(true);
    const res = await getHealthPlansList(getListQuery, {
      org_id: `${organizationId}`,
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
    const res = await getOneQuickLink(getOneQuery, { id: editId });
    if (res?.success === 1) {
      formik.setFieldValue('title', res?.data.title);
      formik.setFieldValue('link', res?.data.link);
      formik.setFieldValue('is_video', res?.data.is_video);
      formik.setFieldValue('description', res?.data.description);
      formik.setFieldValue(
        'eligibility',
        _find(eligibilityList, { id: res?.data.eligibility }) || NULL
      );
      formik.setFieldValue('folder_id', res?.data.folder);
      formik.setFieldValue(
        'usernotonhealthplan',
        res?.data.usernotonhealthplan
      );
      if (res?.data?.healthplanname) {
        formik.setFieldValue(
          'healthplanname',
          convertHealthPlansList(res?.data?.healthplanname) || EMPTY_ARRAY
        );
      }
      formik.setFieldValue('dispalybasedon', res?.data.dispalybasedon);
      formik.setFieldValue('fromdate', setDatePicker(res?.data.fromdate));
      formik.setFieldValue('todate', setDatePicker(res?.data.todate));
    } else {
      serverErrorToast(res);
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
        moduleTitle='Quicklinks'
        pageTitle={editId ? 'Edit Quick Link' : 'Add Quick Link'}
        plugin='Quicklink'
      >
        <Stack
          component={'form'}
          onSubmit={formik.handleSubmit}
          direction={'column'}
          gap={'16px'}
        >
          <Input
            formik={formik}
            name='title'
            label='Title'
            required
            disabled={editId}
          />
          {!editId && (
            <Stack direction={'row'} gap={'14px'} flexWrap={'wrap'}>
              <Button
                type={BUTTON_TYPE.BUTTON}
                text='Internal Documents'
                minwidth={'fit-content'}
                onClick={() => {
                  setDocModal(true);
                  setOrgId(organizationId);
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
          <Input
            formik={formik}
            name='link'
            label='Link'
            required
            disabled={editId}
          />
          <RadioButton
            formik={formik}
            list={isVideoRadio}
            name='is_video'
            label='Is Video?'
            size={'small'}
            disabled={editId}
          />
          <Input
            formik={formik}
            type='textarea'
            name='description'
            label='Description'
            maxRows={5}
            height={150}
            mb={'0'}
            multiline
            disabled={editId}
          />
          <Stack
            direction={{ sm: 'column', md: 'row' }}
            gap={{ xs: '16px', md: '24px' }}
          >
            <SelectBox
              list={eligibilityList}
              formik={formik}
              name={`eligibility`}
              value={formik?.values?.eligibility}
              label='Eligibility'
              optionKey='name'
              mb={'0'}
              disableClearable
              disabled={editId}
            />
            <SelectBox
              list={folderList}
              onDropdownOpen={getFoldersList}
              loading={folderLoading}
              formik={formik}
              name={`folder_id`}
              value={formik?.values?.folder_id}
              label='Folder'
              placeholder='Select Folder'
              optionKey='folder_name'
              mb={'0'}
              disabled={editId}
            />
          </Stack>
          <ControlledCheckbox
            formik={formik}
            name='usernotonhealthplan'
            label='Only for users that are not on a health plan.'
            tooltip={false}
            disabled={editId}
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
              disabled={editId}
            />
          )}
          <Fragment>
            <RadioButton
              formik={formik}
              list={organizationCheckList?.dashboard?.displayBasedOn}
              label={'Display Based On'}
              onChange={() => {
                formik.setFieldValue('fromdate', NULL);
                formik.setFieldValue('todate', NULL);
              }}
              name={`dispalybasedon`}
              size={'small'}
              disabled={editId}
            />
            {formik?.values?.dispalybasedon != 0 && (
              <Stack
                direction={{ sm: 'column', md: 'row' }}
                gap={{ xs: '16px', md: '24px' }}
              >
                {(formik?.values?.dispalybasedon == 1 ||
                  formik?.values?.dispalybasedon == 2) && (
                  <DatePicker
                    formik={formik}
                    name={`fromdate`}
                    value={formik?.values?.fromdate}
                    label='From Date'
                    maxDate={formik?.values?.todate}
                    disabled={editId}
                  />
                )}
                {formik?.values?.dispalybasedon == 2 && (
                  <DatePicker
                    formik={formik}
                    name={`todate`}
                    value={formik?.values?.todate}
                    label='To Date'
                    minDate={formik?.values?.fromdate}
                    disabled={editId}
                  />
                )}
              </Stack>
            )}
          </Fragment>
          <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading || folderLoading || healthLoading}
              formik={formik}
              effect='progress'
              text='Save'
              width={119}
              disabled={editId}
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(
                  `${BROKER_ADMIN_ROUTE.QUICK_LINKS}/${organizationId}/manage-quicklinks`
                );
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(
  AddQuicklinks,
  brokerAdminModulesAccess.programAdministration.quickLinks.managerQuickLinks
);
