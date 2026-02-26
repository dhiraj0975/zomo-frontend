'use client';

// Libraries
import * as Yup from 'yup';
import { useState } from 'react';
import { useFormik } from 'formik';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import _map from 'lodash/map';
import _size from 'lodash/size';

// Common Components
import Input from '@/components/Input';
import { StatusSectionStyled } from '@/styles/common';
import Button from '@/components/Button';
import { Form } from '@/styles/common';
import ActionButton from '@/components/Table/actionButton';
import TableContainer from '@/components/Table';
import DeleteConfirmation from '@/components/Modal/deleteConfirmation';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { fitbitDeleteEmailAdd } from '@/utils/breadcrumbList';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// API
import { useApiQueries } from '@/api';

// Icons
import { DeleteIcon } from '@/images/table';

const DeleteFitBitEmail = () => {
  const { deleteQuery, addUpdateQuery } = useApiQueries();

  useBreadcrumb('Trackers', fitbitDeleteEmailAdd);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [deleteConfirmationModal, setDeleteConfirmationModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [userDetails, setUserDetails] = useState<any>(NULL);
  const [initialValues] = useState<any>({
    fitBitEmailToDelete: EMPTY_STRING,
  });

  const validationSchema = Yup.object().shape({
    fitBitEmailToDelete: Yup.string()
      .email('Please enter a valid email address.')
      .required('Email is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/tracker/authorized-users/get-one',
          {
            username: values?.fitBitEmailToDelete,
          }
        );
        if (response?.data?.success) {
          setLoading(false);
          if (!response?.data?.data) return errorToast(response?.data?.message);
          return setUserDetails(response?.data?.data);
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const deleteRecord = async () => {
    setLoading(true);
    setDeleteConfirmationModal(!deleteConfirmationModal);
    try {
      const response: any = await deleteQuery(
        '/tracker/authorized-users/delete',
        recordId
      );
      if (response?.data?.success) {
        formik.resetForm();
        setLoading(false);
        setUserDetails(NULL);
        return successToast('Fitbit email has been deleted successfully.');
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  return (
    <Box>
      <Meta title='Fitbit Delete Email' description='' />
      <DeleteConfirmation
        openModal={deleteConfirmationModal}
        toggle={() => setDeleteConfirmationModal(!deleteConfirmationModal)}
        deleteRecord={deleteRecord}
        setRecordId={setRecordId}
        title='email'
      />
      <Form onSubmit={formik.handleSubmit} noValidate>
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>Fitbit Delete Email</Typography>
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
                text='Search Email'
                backgroundColor='var(--color-button-background-alt)'
                borderColor='var(--color-button-background-alt)'
                loading={loading}
                width={128}
              />
            </Box>
          </Grid>
        </Grid>
        <Box maxWidth={{ lg: '90%', xl: '80%' }}>
          <Input
            formik={formik}
            type='text'
            name='fitBitEmailToDelete'
            label='FitBit Email To Delete'
            required
          />
          {userDetails && (
            <TableContainer marginTop={40}>
              <TableHead>
                <TableRow>
                  <TableCell width='90%'>Email</TableCell>
                  <TableCell width='10%'>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>{userDetails?.username}</TableCell>
                  <TableCell>
                    <ActionButton
                      icon={<DeleteIcon />}
                      title='Delete'
                      onClick={() => {
                        setRecordId({
                          id: userDetails?.id,
                        });
                        setDeleteConfirmationModal(!deleteConfirmationModal);
                      }}
                    />
                  </TableCell>
                </TableRow>
              </TableBody>
            </TableContainer>
          )}
        </Box>
      </Form>
    </Box>
  );
};

export default withRole(
  DeleteFitBitEmail,
  modulesAccess?.trackers?.deleteFitbitEmail
);
