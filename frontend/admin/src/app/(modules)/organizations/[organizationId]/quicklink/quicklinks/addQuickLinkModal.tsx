// Libraries
import * as Yup from 'yup';
import { useState, useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import moment from 'moment';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';

// Common Components
import Modal from '@/components/Modal';
import DatePicker from '@/components/DatePicker';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import FocusError from '@/components/FocusError';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import CheckBoxGroupButtons from '@/components/CheckBox/groupButtons';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import DocumentLinksModal from '@/components/DocumentLinksModal';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  DATE_FORMATE,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import {
  addHttpURL,
  setDefaultCheckList,
  getCheckListValues,
  getPlansList,
  getUpdatedFields,
} from '@common/helpers/defaults';

import {
  setDatePickerFormat,
  checkKeyExitOrNot,
  passDateFormatInRequest,
} from '@common/helpers/date';
import {
  quickLinkCheckList,
  eligibilityList,
} from '@common/mocks/organizations';

// API
import { useApiQueries } from '@/api';

const AddQuickLinkModal = ({
  organizationId,
  userId,
  openModal,
  toggle,
  editDetails,
  refresh,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  const [recordId, setRecordId] = useState<object | any>(NULL);
  const [documentLinksModal, setDocumentLinksModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [organizationsSelectLoading, setOrganizationsSelectLoading] =
    useState(false);
  const [foldersList, setFoldersList] = useState(EMPTY_ARRAY);
  const [healthPlansList, setHealthPlansList] = useState<any>(EMPTY_ARRAY);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    addLink: EMPTY_STRING,
    isVideo: quickLinkCheckList?.isVideo[1],
    description: EMPTY_STRING,
    eligibility: eligibilityList[0],
    selectFolder: NULL,
    userHealthPlan: quickLinkCheckList.userHealthPlan,
    selectHealthPlans: EMPTY_ARRAY,
    displayBasedOn: quickLinkCheckList?.displayBasedOn[0],
    fromDate: NULL,
    toDate: NULL,
  });

  const getFoldersList = async () => {
    setOrganizationsSelectLoading(true);
    try {
      const response: any = await getListQuery(
        '/quick-link/quick-link-folders/list',
        {
          c_companies_id: `${organizationId}`,
        }
      );
      if (response?.data?.success) {
        setFoldersList(response?.data?.data);
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const getHealthPlansList = async () => {
    setOrganizationsSelectLoading(true);
    try {
      const response: any = await getListQuery('/user/get-health-plan', {
        org_id: `${organizationId}`,
      });
      if (response?.data?.success) {
        setHealthPlansList(getPlansList(response?.data?.data));
        return setOrganizationsSelectLoading(false);
      }
      setOrganizationsSelectLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setOrganizationsSelectLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/quick-link/quick-link/get-one',
        {
          id: editDetails?.id,
          c_companies_id: organizationId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          title: response?.data?.data?.title || EMPTY_STRING,
          addLink: response?.data?.data?.link || EMPTY_STRING,
          isVideo:
            _find(quickLinkCheckList?.isVideo, {
              value: response?.data?.data?.is_video,
            }) || quickLinkCheckList?.isVideo[1],
          description: response?.data?.data?.description || EMPTY_STRING,
          eligibility:
            _find(eligibilityList, { id: response?.data?.data?.eligibility }) ||
            eligibilityList[0],
          selectFolder: response?.data?.data?.folder || NULL,
          userHealthPlan: setDefaultCheckList(
            formik?.values?.userHealthPlan,
            response?.data?.data
          ),
          selectHealthPlans: getPlansList(response?.data?.data?.healthplanname),
          displayBasedOn:
            _find(quickLinkCheckList?.displayBasedOn, {
              value: response?.data?.data?.dispalybasedon,
            }) || quickLinkCheckList?.displayBasedOn[0],
          fromDate: _includes([1, 2], response?.data?.data?.dispalybasedon)
            ? setDatePickerFormat(response?.data?.data?.fromdate)
            : NULL,
          toDate: _includes([2], response?.data?.data?.dispalybasedon)
            ? setDatePickerFormat(response?.data?.data?.todate)
            : NULL,
        };
        setInitialValues(newInitialValues);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (editDetails) setDefaultValue();
  }, []);

  useEffect(() => {
    if (openModal) {
      getFoldersList();
      getHealthPlansList();
    }
  }, [openModal]);

  const closeModel = () => {
    formik.resetForm();
    toggle();
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    addLink: Yup.string().required('Add link is required.'),
    fromDate: Yup.date().when('displayBasedOn', (condition, schema) => {
      if (condition[0]?.value === 1) {
        return schema.required('From date is required.');
      } else if (condition[0]?.value === 2) {
        return schema.required('From date is required.');
      }
      return schema.notRequired();
    }),
    toDate: Yup.date().when('displayBasedOn', (condition, schema) =>
      condition[0]?.value === 2
        ? schema.required('To date is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails
            ? '/quick-link/quick-link/update'
            : '/quick-link/quick-link/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            created_by: userId,
            c_companies_id: organizationId,
            title: updatedFields?.title,
            link: updatedFields?.addLink,
            is_video: updatedFields?.isVideo?.value,
            description: updatedFields?.description,
            eligibility: updatedFields?.eligibility?.id,
            folder_id: checkKeyExitOrNot(
              'selectFolder',
              updatedFields,
              'select'
            ),
            healthplanname:
              values?.userHealthPlan[0]?.isCheck !== 1
                ? _map(values?.selectHealthPlans, 'name')
                : UNDEFINED,
            dispalybasedon: updatedFields?.displayBasedOn?.value,
            fromdate: passDateFormatInRequest(updatedFields?.fromDate),
            todate: passDateFormatInRequest(updatedFields?.toDate),
            sort_order: 1,
            ...getCheckListValues(values?.userHealthPlan),
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            editDetails
              ? 'Quick link has been updated successfully.'
              : 'Quick link has been created successfully.'
          );
          refresh();
          setLoading(false);
          closeModel();
          return;
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Modal
      open={openModal}
      width={800}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={`${editDetails ? 'Edit' : 'Add'} Quicklink`}
      yesButtonText={editDetails ? 'Update' : 'Create'}
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <FocusError formik={formik} />
          <DocumentLinksModal
            openModal={documentLinksModal}
            toggle={() => setDocumentLinksModal(!documentLinksModal)}
            recordId={recordId}
            setRecordId={setRecordId}
            addLink={(data: any) => {
              formik.setFieldTouched('title', false);
              formik.setFieldTouched('addLink', false);
              formik.setFieldTouched('description', false);
              formik.setFieldValue('title', data?.title);
              formik.setFieldValue('addLink', data?.doc_name);
              formik.setFieldValue('description', data?.description);
            }}
          />
          <Stack direction='row' alignItems='center' spacing={1.3}>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Internal Documents'
                onClick={() => {
                  setRecordId({
                    organizationId,
                  });
                  setDocumentLinksModal(!documentLinksModal);
                }}
                width={174}
                marginBottom={15}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Public Documents'
                onClick={() => setDocumentLinksModal(!documentLinksModal)}
                width={165}
                marginBottom={15}
              />
            </Box>
          </Stack>
          <Input
            formik={formik}
            type='text'
            name='title'
            label='Title'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='addLink'
            label={`${editDetails ? 'Update' : 'Add'} Link`}
            onBlur={() =>
              formik.setFieldValue(
                'addLink',
                addHttpURL(formik?.values?.addLink)
              )
            }
            marginBottom={15}
            required
          />
          <RadioGroupButtons
            label='Is Video?'
            list={quickLinkCheckList?.isVideo}
            checked={formik?.values?.isVideo}
            onClick={(value: any) => formik.setFieldValue('isVideo', value)}
            marginBottom={2}
          />
          <Input
            formik={formik}
            type='textarea'
            name='description'
            label='Description'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <SelectBox
            list={eligibilityList}
            formik={formik}
            name='eligibility'
            label='Eligibility'
            placeHolder='-Select Eligibility-'
            optionKey='name'
            marginBottom={15}
            disableClearable
          />
          <SelectBox
            list={foldersList}
            formik={formik}
            name='selectFolder'
            label='Select Folder'
            placeHolder='-Select Folder-'
            optionKey='folder_name'
            loading={organizationsSelectLoading}
            marginBottom={15}
          />
          <CheckBoxGroupButtons
            list={formik?.values?.userHealthPlan}
            onClick={(newList: any) =>
              formik.setFieldValue('userHealthPlan', newList)
            }
            marginBottom={2}
          />
          {formik?.values?.userHealthPlan[0]?.isCheck !== 1 && (
            <SelectBox
              list={healthPlansList}
              formik={formik}
              name='selectHealthPlans'
              label='Select a Health Plans'
              placeHolder='-Select Health Plans-'
              optionKey='name'
              loading={organizationsSelectLoading}
              marginBottom={15}
              multiple
            />
          )}
          <RadioGroupButtons
            label='Display Based On'
            list={quickLinkCheckList?.displayBasedOn}
            checked={formik?.values?.displayBasedOn}
            onClick={(value: any) =>
              formik.setFieldValue('displayBasedOn', value)
            }
            marginBottom={2}
          />
          <Grid container columnSpacing={2.5}>
            {(formik?.values?.displayBasedOn?.value === 1 ||
              formik?.values?.displayBasedOn?.value === 2) && (
              <Grid
                size={{
                  xs: 12,
                  sm: formik?.values?.displayBasedOn?.value === 2 ? 6 : 12,
                  md: formik?.values?.displayBasedOn?.value === 2 ? 6 : 12,
                }}
              >
                <DatePicker
                  formik={formik}
                  name='fromDate'
                  label='From Date'
                  maxDate={
                    formik?.values?.displayBasedOn?.value === 2
                      ? setDatePickerFormat(formik?.values?.toDate)
                      : NULL
                  }
                  marginBottom={15}
                  disablePast
                  required
                />
              </Grid>
            )}
            {formik?.values?.displayBasedOn?.value === 2 && (
              <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                <DatePicker
                  formik={formik}
                  name='toDate'
                  label='To Date'
                  minDate={setDatePickerFormat(formik?.values?.fromDate)}
                  marginBottom={15}
                  disablePast
                  required
                />
              </Grid>
            )}
          </Grid>
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default AddQuickLinkModal;
