'use client';

// Libraries
import { useState } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _filter from 'lodash/filter';

// Common Components
import Button from '@/components/Button';
import { Form, StatusSectionStyled } from '@/styles/common';
import FileView from '@/components/FileView';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import DropZone from '@/components/DropZone';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { assetsAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useSelector, RootState } from '@/redux/store';

// API
import { useApiQueries } from '@/api';
const AddEmailConfigure = () => {
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const { addUpdateQuery } = useApiQueries();

  useBreadcrumb('Communication', assetsAdd);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues] = useState({
    addAssetsItem: EMPTY_ARRAY,
  });

  const formik = useFormik({
    initialValues,
    onSubmit: async (values) => {
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/communication/email-configs/create',
          {
            addAssetsItem: '',
          }
        );
        if (response?.data?.success) {
          successToast('Assets has been added successfully.');
          return router.push(
            `/communication/assets${tableFilter?.assets || EMPTY_STRING}`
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

  const removeFile = (index: number) => {
    formik.setFieldValue(
      'addAssetsItem',
      _filter(
        formik?.values?.addAssetsItem,
        (item: any, key: number) => key !== index
      )
    );
  };

  return (
    <Box>
      <Meta title='Add Assets' description='' />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Add Assets item</Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Create'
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
                  `/communication/assets${tableFilter?.assets || EMPTY_STRING}`
                )
              }
              width={85}
            />
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <DropZone
            uploadFile={(file: any) =>
              formik.setFieldValue('addAssetsItem', file)
            }
            fileSize={10}
            marginBottom={15}
            multiple
          />
          <Stack spacing={2}>
            {_map(formik?.values?.addAssetsItem, (file: any, index: number) => (
              <FileView file={file} removeFile={() => removeFile(index)} />
            ))}
          </Stack>
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  AddEmailConfigure,
  modulesAccess?.communication?.assets?.add
);
