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
import _size from 'lodash/size';
import _find from 'lodash/find';

// Common Components
import Switch from '@/components/Switch';
import Input from '@/components/Input';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import { communicationCheckList } from '@common/mocks/communication';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  UNDEFINED,
  NULL,
  EMPTY_ARRAY,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { mailingGroupsAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const AddMailingGroup = () => {
  const params = useParams<{ id: string[] }>();
  const mailingGroupId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, getListQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { isLoading, organizationsList, tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Communication',
    mailingGroupsAdd(
      mailingGroupId ? 'Edit Mailing Group' : 'Add Mailing Group'
    )
  );
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues] = useState({
    groupName: EMPTY_STRING,
    organizations: EMPTY_ARRAY,
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/communication/email-configs/get-one',
        {
          id: mailingGroupId,
        }
      );
      if (response?.data?.success) {
        formik.setFieldValue(
          'senderFirstName',
          response?.data?.data?.first_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'senderLastName',
          response?.data?.data?.last_name || EMPTY_STRING
        );
        formik.setFieldValue(
          'senderEmail',
          response?.data?.data?.email || EMPTY_STRING
        );
        formik.setFieldValue(
          'source',
          _find(communicationCheckList?.source, {
            value: response?.data?.data?.source,
          }) || communicationCheckList?.source[0]
        );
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
    if (mailingGroupId) setDefaultValue();
  }, []);

  const validationSchema = Yup.object().shape({
    groupName: Yup.string().trim().required('Sender first name is required.'),
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          mailingGroupId
            ? '/communication/email-configs/update'
            : '/communication/email-configs/create',
          {
            id: mailingGroupId ? mailingGroupId : UNDEFINED,
            groupName: values?.groupName,
            organization_id: getMultipleSelectBoxIds(values?.organizations),
            status: status ? 1 : 0,
          },
          mailingGroupId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            mailingGroupId
              ? 'Mailing group has been updated successfully.'
              : 'Mailing group has been created successfully.'
          );
          return router.push(
            `/communication/mailing-groups${
              tableFilter?.mailingGroups || EMPTY_STRING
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
      <Meta
        title={mailingGroupId ? 'Edit Mailing Group' : 'Add Mailing Group'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {mailingGroupId ? 'Edit' : 'Add'} Mailing Group
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {mailingGroupId && (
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
              text={mailingGroupId ? 'Update' : 'Create'}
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
                  `/communication/mailing-groups${
                    tableFilter?.mailingGroups || EMPTY_STRING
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
            name='groupName'
            label='Group Name'
            marginBottom={15}
            required
          />
          <SelectBox
            list={organizationsList}
            formik={formik}
            name='organizations'
            label='Organizations'
            placeHolder='-Select Organizations-'
            onDropdownOpen={() => dispatch(setOrganizationsList(getListQuery))}
            optionKey='company_name'
            loading={isLoading === 'organizations'}
            multiple
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddMailingGroup,
  modulesAccess?.communication?.emailConfigure?.add
);
