'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _find from 'lodash/find';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import SelectBox from '@/components/SelectBox';
import Button from '@/components/Button';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';
import SingleButton from '@/components/CheckBox/singleButton';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { formatCurrency } from '@common/helpers/setCurrency';
import { reimbursementsCreteFormAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { activityTrackerCheckList } from '@common/mocks/activityTracker';
import {
  convertStringToArray,
  getMultipleSelectBoxIds,
  getUpdatedFields,
} from '@common/helpers/defaults';
import { checkKeyExitOrNot } from '@common/helpers/date';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';
import { setFormsListRefetch } from '@/redux/slices/reimbursementsSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

// Icons
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';

const CreateForm = () => {
  const params = useParams<{ id: string[] }>();
  const formId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery, getListQuery } = useApiQueries();

  useBreadcrumb(
    'Reimbursements',
    reimbursementsCreteFormAdd(formId ? 'Edit Form' : 'Create Form')
  );
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [activitiesList, setActivitiesList] = useState(EMPTY_ARRAY);
  const [activitiesListLoading, setActivitiesListLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    description: EMPTY_STRING,
    organization: NULL,
    activities: EMPTY_ARRAY,
    actualAmount: EMPTY_STRING,
    activityDate: activityTrackerCheckList?.activityDate[0],
    attachments: activityTrackerCheckList?.attachments[0],
    approval: activityTrackerCheckList?.approval[0],
    checkList: activityTrackerCheckList?.createForm,
    attachmentRequest: false,
    multipleSelection: false,
  });

  const getActivitiesList = async (
    value: any,
    list?: any,
    newInitialValues?: any
  ) => {
    if (!value?.id) return setActivitiesList(EMPTY_ARRAY);
    setActivitiesListLoading(true);
    try {
      const response: any = await getListQuery(
        endpoints?.reimbursements?.activities?.list,
        {
          org_id: value?.id,
          enable_reimbursement: 1,
          status: 1,
        }
      );
      if (response?.data?.success) {
        setActivitiesList(response?.data?.data);
        const selectedIds = convertStringToArray(list);
        const activities = _filter(response?.data?.data, (list: any) =>
          _includes(selectedIds, list?.id)
        );
        setActivitiesListLoading(false);
        if (newInitialValues) {
          return setInitialValues({
            ...newInitialValues,
            activities: activities,
          });
        }
        return formik.setFieldValue('activities', activities);
      }
      setActivitiesListLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setActivitiesListLoading(false);
      return serverErrorToast(error);
    }
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.reimbursements?.forms?.getOne,
        {
          id: formId,
        }
      );
      if (response?.data?.success) {
        const newInitialValues = {
          title: response?.data?.data?.title || EMPTY_STRING,
          description: response?.data?.data?.description || EMPTY_STRING,
          organization: response?.data?.data?.company || NULL,
          actualAmount: response?.data?.data?.act_reim_amount
            ? formatCurrency(response?.data?.data?.act_reim_amount)
            : EMPTY_STRING,
          activityDate:
            _find(activityTrackerCheckList?.activityDate, {
              value: response?.data?.data?.activity_date,
            }) || activityTrackerCheckList?.activityDate[0],
          attachments:
            _find(activityTrackerCheckList?.attachments, {
              value: response?.data?.data?.attachments,
            }) || activityTrackerCheckList?.attachments[0],
          approval:
            _find(activityTrackerCheckList?.approval, {
              value: response?.data?.data?.approval_type,
            }) || activityTrackerCheckList?.approval[0],
          attachmentRequest:
            response?.data?.data?.attachment_req === 1 ? true : false,
          multipleSelection:
            response?.data?.data?.multiple_selection === 1 ? true : false,
        };
        getActivitiesList(
          response?.data?.data?.company,
          response?.data?.data?.activity_id,
          newInitialValues
        );
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (formId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    organization: Yup.object().required('Organization is required.'),
    activities: Yup.array()
      .required('Activity is required.')
      .min(1, 'Please select at least one activity.'),
    actualAmount: Yup.number()
      .required('Actual Amount is required')
      .min(0, 'Amount cannot be negative')
      .max(999999, 'Amount cannot exceed 6 digits'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: formId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          formId
            ? endpoints?.reimbursements?.forms?.update
            : endpoints?.reimbursements?.forms?.create,
          {
            id: formId ? formId : UNDEFINED,
            title: updatedFields?.title,
            description: updatedFields?.description,
            org_id: values?.organization?.id,
            act_reim_amount: checkKeyExitOrNot(
              'actualAmount',
              updatedFields,
              'amount'
            ),
            activity_date: updatedFields?.activityDate?.value,
            attachments: updatedFields?.attachments?.value,
            approval_type: updatedFields?.approval?.value,
            activity_id: getMultipleSelectBoxIds(updatedFields?.activities),
            attachment_req:
              values?.attachments?.value === 1 && values?.attachmentRequest
                ? 1
                : 0,
            multiple_selection: values?.multipleSelection ? 1 : 0,
            status: status ? 1 : 0,
          },
          formId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            formId
              ? 'Form has been updated successfully.'
              : 'Form has been created successfully.'
          );
          dispatch(setFormsListRefetch(true));
          return router.push(
            `/reimbursements/forms${
              tableFilter?.reimbursementForms || EMPTY_STRING
            }`
          );
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <Meta title={formId ? 'Edit Form' : 'Create Form'} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {formId ? 'Edit' : 'Create'} Form
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {formId && (
              <Stack
                direction='row'
                alignItems='center'
                spacing={1.3}
                className='cursor-pointer'
              >
                <Switch
                  defaultChecked={status}
                  onChange={() => setStatus(!status)}
                />
                <Typography color='var(--color-title)'>Status</Typography>
              </Stack>
            )}
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={formId ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Cancel'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() =>
                router.push(
                  `/reimbursements/forms${
                    tableFilter?.reimbursementForms || EMPTY_STRING
                  }`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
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
            type='textarea'
            name='description'
            label='Description'
            maxRows={5}
            height={150}
            marginBottom={15}
            multiline
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organization'
            label='Select Organization'
            placeHolder='-Select Organization-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            onChange={(value: any) => getActivitiesList(value)}
            loading={isLoading === 'organizations'}
            disabled={formId}
            marginBottom={15}
            required
          />
          {formik?.values?.organization && (
            <SelectBox
              list={activitiesList}
              formik={formik}
              name='activities'
              label='Select Reimbursements'
              placeHolder='-Select Activities-'
              optionKey='activity_name'
              loading={activitiesListLoading}
              marginBottom={15}
              multiple
              required
            />
          )}
          <Input
            formik={formik}
            type='number'
            name='actualAmount'
            label='Actual Amount'
            showStartIcon={<AttachMoneyOutlinedIcon />}
            marginBottom={15}
            required
            minValue={0}
            // amount
          />
          <RadioGroupButtons
            label='Reimbursement Date (Show / Hide)'
            list={activityTrackerCheckList?.activityDate}
            checked={formik?.values?.activityDate}
            onClick={(value: any) =>
              formik.setFieldValue('activityDate', value)
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Attachments (Show / Hide)'
            list={activityTrackerCheckList?.attachments}
            checked={formik?.values?.attachments}
            onClick={(value: any) => formik.setFieldValue('attachments', value)}
            marginBottom={2}
          />
          {formik?.values?.attachments?.value === 1 && (
            <SingleButton
              title='Attachment Required'
              checked={formik?.values?.attachmentRequest}
              onClick={() =>
                formik.setFieldValue(
                  'attachmentRequest',
                  !formik?.values?.attachmentRequest
                )
              }
              marginBottom={2}
            />
          )}
          <SingleButton
            title=' Allow multiple submission of single activities'
            checked={formik?.values?.multipleSelection}
            onClick={() =>
              formik.setFieldValue(
                'multipleSelection',
                !formik?.values?.multipleSelection
              )
            }
            marginBottom={2}
          />
          <RadioGroupButtons
            label='Approval'
            list={activityTrackerCheckList?.approval}
            checked={formik?.values?.approval}
            onClick={(value: any) => formik.setFieldValue('approval', value)}
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  CreateForm,
  modulesAccess?.reimbursements?.forms?.create
);
