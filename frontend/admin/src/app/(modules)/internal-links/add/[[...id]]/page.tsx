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
import _lowerCase from 'lodash/lowerCase';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Switch from '@/components/Switch';
import SelectBox from '@/components/SelectBox';
import Input from '@/components/Input';
import FocusError from '@/components/FocusError';
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { internalLinkAdd } from '@/utils/breadcrumbList';
import { pluginList } from '@common/mocks/organizations';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';
import { addHttpURL, getUpdatedFields } from '@common/helpers/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setInterLinksListRefetch } from '@/redux/slices/internalLinksSlice';

// API
import { useApiQueries } from '@/api';

const AddInternalLink = () => {
  const params = useParams<{ id: string[] }>();
  const internalLinkId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb(
    'Internal Link',
    internalLinkAdd(internalLinkId ? 'Edit Internal Link' : 'Add Internal Link')
  );

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [buttonLoading, setButtonLoading] = useState(false);
  const [status, setStatus] = useState(true);
  const [initialValues, setInitialValues] = useState<any>({
    title: EMPTY_STRING,
    plugin: NULL,
    controller: EMPTY_STRING,
    action: EMPTY_STRING,
    addLink: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    plugin: Yup.object().required('Plugin is required.'),
    controller: Yup.string().required('Controller is required.'),
    action: Yup.string().required('Action is required.'),
    addLink: Yup.string().required('Add link is required.'),
  });

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/interlinks/get-one', {
        id: internalLinkId,
      });
      if (response?.data?.success) {
        const newInitialValues = {
          plugin:
            _find(
              pluginList,
              ({ id }) => _lowerCase(id) === response.data.data.plugin
            ) || NULL,
          title: response.data.data.linktitle || EMPTY_STRING,
          controller: response.data.data.controller || EMPTY_STRING,
          action: response.data.data.action || EMPTY_STRING,
          addLink: response.data.data.newlink || EMPTY_STRING,
        };
        setInitialValues(newInitialValues);
        setStatus(response?.data?.data?.status ? true : false);
        setLoading(false);
        return;
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (internalLinkId) setDefaultValue();
  }, []);

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: internalLinkId ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          internalLinkId ? '/interlinks/update' : '/interlinks/create',
          {
            id: internalLinkId ? internalLinkId : UNDEFINED,
            linktitle: updatedFields?.title,
            plugin: updatedFields?.plugin
              ? _lowerCase(updatedFields?.plugin?.id)
              : UNDEFINED,
            controller: updatedFields?.controller,
            action: updatedFields?.action,
            newlink: updatedFields?.addLink,
            status: status ? 1 : 0,
          },
          internalLinkId ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          successToast(
            internalLinkId
              ? 'Internal link has been updated successfully.'
              : 'Internal link has been created successfully.'
          );
          dispatch(setInterLinksListRefetch(true));
          return router.push(
            `/internal-links${tableFilter?.internalLinks || EMPTY_STRING}`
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
        title={internalLinkId ? 'Edit Internal Link' : 'Add Internal Link'}
        description=''
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {internalLinkId ? 'Edit' : 'Add'} Internal Link
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            {internalLinkId && (
              <Box>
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
              </Box>
            )}
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text={internalLinkId ? 'Update' : 'Create'}
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={buttonLoading}
                width={85}
              />
            </Box>
            <Box>
              <Button
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Cancel'
                backgroundColor='var(--color-button-background-secondary)'
                textColor='var(--color-button-text-secondary)'
                borderColor='var(--color-button-background-secondary)'
                onClick={() =>
                  router.push(
                    `/internal-links${
                      tableFilter?.internalLinks || EMPTY_STRING
                    }`
                  )
                }
                width={85}
              />
            </Box>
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
          <SelectBox
            list={pluginList}
            formik={formik}
            name='plugin'
            label='Plugin'
            optionKey='name'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='controller'
            label='Controller'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='action'
            label='Action'
            marginBottom={15}
            required
          />
          <Input
            formik={formik}
            type='text'
            name='addLink'
            label='Add Link'
            required
          />
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(AddInternalLink, modulesAccess?.internalLinks?.add);
