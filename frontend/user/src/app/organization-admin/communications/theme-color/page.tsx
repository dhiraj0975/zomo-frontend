'use client';

import Button from '@/components/Button';
import ColorPicker from '@/components/ColorPicker';
import PageContainer from '@/components/Container/pageContainer';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import useAuth from '@/contexts/useAuth';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  NULL,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import { ORG_ROUTE } from '@/utils/routeConstant';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import {
  getCommunicationTheme,
  updateCommunicationTheme,
} from '@/redux/actions/oragnizationActions/communication';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const CommunicationTheme = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [resetConfirmModal, setResetConfirmModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<any>();
  const router = useRouter();
  const { user } = useAuth();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const handleThemeSubmit = async (values: any) => {
    setLoading(true);
    if (editId) {
      const payload = {
        id: editId || UNDEFINED,
        org_id: user?.org_id,
        newsletterthemecolors: JSON.stringify(values),
      };
      const res = await updateCommunicationTheme(addUpdateQuery, payload);

      if (res?.success === 1) {
        successToast(res?.message);
      } else {
        serverErrorToast(res);
      }
    }
    setLoading(false);
  };

  const formik = useFormik({
    initialValues: {
      PrimaryColors: EMPTY_STRING,
      SecondaryColors: EMPTY_STRING,
      PrimaryVariantColors: EMPTY_STRING,
      SecondaryVariantColors: EMPTY_STRING,
      BackgroundColors: EMPTY_STRING,
      BackgroundVariantColors: EMPTY_STRING,
      FontColors: EMPTY_STRING,
    },
    onSubmit: handleThemeSubmit,
  });

  const handleReset = () => {
    formik.resetForm();
    setResetConfirmModal(!resetConfirmModal);
  };

  const formField = [
    {
      label: 'Primary Color',
      placeholder: 'Enter Primary Color (#00000)',
      name: 'PrimaryColors',
    },
    {
      label: 'Secondary Color',
      placeholder: 'Enter Secondary Color (#00000)',
      name: 'SecondaryColors',
    },
    {
      label: 'Primary Variant Color',
      placeholder: 'Enter Primary Variant Color (#00000)',
      name: 'PrimaryVariantColors',
    },
    {
      label: 'Secondary Variant Color',
      placeholder: 'Enter Secondary Variant Color (#00000)',
      name: 'SecondaryVariantColors',
    },
    {
      label: 'Background Color',
      placeholder: 'Enter Background Color (#00000)',
      name: 'BackgroundColors',
    },
    {
      label: 'Background Variant Color',
      placeholder: 'Enter Background Variant Color (#00000)',
      name: 'BackgroundVariantColors',
    },
    {
      label: 'Font Color',
      placeholder: 'Enter Font Color (#00000)',
      name: 'FontColors',
    },
  ];

  const setDefaultValues = async () => {
    setLoading(true);
    const res = await getCommunicationTheme(getOneQuery, {
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      if (res?.data) {
        setEditId(res?.data.id);

        const themeData = res?.data?.newsletterthemecolors
          ? JSON.parse(res?.data?.newsletterthemecolors)
          : NULL;

        if (themeData) {
          formik.setValues(themeData);
        }
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    setDefaultValues();
  }, []);

  return (
    <Fragment>
      <ConfirmationModal
        openModal={resetConfirmModal}
        title={'Reset Theme'}
        toggle={() => setResetConfirmModal(!resetConfirmModal)}
        description='Are you sure you want to reset the theme settings to default?'
        action={handleReset}
      />
      <PageContainer
        moduleTitle='Communication'
        pageTitle='Theme'
        action={
          <Button
            type={BUTTON_TYPE.SUBMIT}
            text='Reset To Default'
            onClick={() => setResetConfirmModal(!resetConfirmModal)}
            width={isMobile ? '100%' : 'fit-content'}
          />
        }
        plugin='Communication'
      >
        <Stack component={'form'} onSubmit={formik.handleSubmit}>
          <Grid container spacing={'16px'}>
            {_map(formField, (field, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                <ColorPicker
                  formik={formik}
                  label={field.label}
                  placeholder={field.placeholder}
                  name={field.name}
                />
              </Grid>
            ))}
          </Grid>
          <Stack direction={'row'} mt={'24px'} gap={'14px'} flexWrap={'wrap'}>
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={loading}
              formik={formik}
              effect='progress'
              text='Apply'
              width={119}
            />
            <Button
              className='outline-primary'
              text='Cancel'
              onClick={() => {
                router.push(ORG_ROUTE.CAMPAIGN);
              }}
            />
          </Stack>
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(CommunicationTheme, modulesAccess.communication);
