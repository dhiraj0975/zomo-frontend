'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter, useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';
import CommonSSO from './common';
import EHealthSSO from './eHealth';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { ssoConnect } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

const ssoMap: Record<number, string> = {
  1: 'eHealth',
  2: 'DUO',
  3: 'Microsoft Graph',
  4: 'One Strive',
  5: 'Okta',
};

const SelectedSSO = () => {
  const params = useParams<{
    organizationId: string;
    ssoId: string;
  }>();
  const organizationId = params?.organizationId
    ? parseInt(params?.organizationId)
    : NULL;
  const ssoId = params?.ssoId ? parseInt(params?.ssoId) : NULL;
  const currentSSO = ssoMap[ssoId ?? 1] ?? EMPTY_STRING;

  const { addUpdateQuery } = useApiQueries();

  useBreadcrumb('Add SSO', ssoConnect(organizationId, currentSSO));

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState<boolean | number>(false);
  const [initialValues] = useState<any>({
    chooseOn: { name: 'SAML', value: 1 },
    IDPMetadata: NULL,
    bpassMain: EMPTY_STRING,
    sKey: EMPTY_STRING,
    corporateID: EMPTY_STRING,
    appState: EMPTY_STRING,
    screeningType: EMPTY_STRING,
    secretCallKey: EMPTY_STRING,
    clientID: EMPTY_STRING,
    clientPassword: EMPTY_STRING,
    resourceURL: EMPTY_STRING,
    redirectURL: EMPTY_STRING,
    domainName: EMPTY_STRING,
    apiVersion: EMPTY_STRING,
    authUrl: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    IDPMetadata: Yup.object().when('$condition', (condition, schema) =>
      _includes([1], ssoId)
        ? schema.required('IDP metadata is required.')
        : schema.notRequired()
    ),
    clientID: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Client id is required.')
        : schema.notRequired()
    ),
    clientPassword: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Client password is required.')
        : schema.notRequired()
    ),
    resourceURL: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Resource url is required.')
        : schema.notRequired()
    ),
    redirectURL: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Redirect url is required.')
        : schema.notRequired()
    ),
    domainName: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Domain name is required.')
        : schema.notRequired()
    ),
    apiVersion: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Api version is required.')
        : schema.notRequired()
    ),
    authUrl: Yup.string().when('$condition', (condition, schema) =>
      _includes([2, 3, 4, 5], ssoId)
        ? schema.required('Auth url is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      // setButtonLoading(true);
      // try {
      //   const response: any = await addUpdateQuery('/interlinks/update', {
      //     id: ssoId,
      //   });
      //   if (response?.data?.success) {
      //     successToast('SSO has been created successfully.');
      //     return router.push('/organizations/1230/add-sso');
      //   }
      //   setButtonLoading(false);
      //   serverErrorToast(response);
      // } catch (error) {
      //   setButtonLoading(false);
      //   return serverErrorToast(error);
      // }
    },
  });

  return (
    <Box>
      <Meta title={currentSSO} description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>{currentSSO}</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Box>
              <Button
                type={BUTTON_TYPE.SUBMIT}
                variant={BUTTON_VARIANT_TYPE.CONTAINED}
                text='Connect'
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
                  router.push(`/organizations/${organizationId}/add-sso`)
                }
                width={85}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          {ssoId === 1 ? (
            <EHealthSSO formik={formik} />
          ) : (
            <CommonSSO formik={formik} />
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(SelectedSSO, modulesAccess?.organizations?.addSSO);
