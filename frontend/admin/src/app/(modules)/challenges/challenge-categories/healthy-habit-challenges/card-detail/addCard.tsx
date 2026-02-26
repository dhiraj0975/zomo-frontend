'use client';

// Libraries
import * as Yup from 'yup';
import { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import _isEmpty from 'lodash/isEmpty';

// Common Components
import Input from '@/components/Input';
import Button from '@/components/Button';
import FocusError from '@/components/FocusError';
import { Form, StatusSectionStyled } from '@/styles/common';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NO_CHANGES_FOUND,
  UNDEFINED,
  NULL,
} from '@common/constants/defaults';
import { getUpdatedFields } from '@common/helpers/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// API
import { useApiQueries } from '@/api';

const getDefaultValues = () => ({
  title: EMPTY_STRING,
  orderNumber: EMPTY_STRING,
  description: EMPTY_STRING,
});

const AddCard = ({ editDetails, setEditDetails, refresh }: any) => {
  const { addUpdateQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const [buttonLoading, setButtonLoading] = useState(false);
  const [initialValues, setInitialValues] = useState<any>(getDefaultValues());

  const setDefaultValue = async () => {
    const newInitialValues = {
      title: editDetails?.name || EMPTY_STRING,
      orderNumber: editDetails?.order_no || EMPTY_STRING,
      description: editDetails?.description || EMPTY_STRING,
    };
    setInitialValues(newInitialValues);
  };

  const clearFormDetails = () => {
    formik.resetForm({
      values: getDefaultValues(),
    });
  };

  useEffect(() => {
    if (editDetails) {
      setDefaultValue();
    } else {
      clearFormDetails();
    }
  }, [editDetails]);

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required.'),
    orderNumber: Yup.string().required('Order number is required.'),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: editDetails ? true : false,
    onSubmit: async (values) => {
      const updatedFields = getUpdatedFields(initialValues, values);
      if (_isEmpty(updatedFields)) return errorToast(NO_CHANGES_FOUND);
      setButtonLoading(true);
      try {
        const response: any = await addUpdateQuery(
          editDetails ? '/challenge/cards/update' : '/challenge/cards/create',
          {
            id: editDetails ? editDetails?.id : UNDEFINED,
            name: updatedFields?.title,
            order_no: updatedFields?.orderNumber,
            description: updatedFields?.description,
            schedule_id: 0,
          },
          editDetails ? 'put' : UNDEFINED
        );
        if (response?.data?.success) {
          clearFormDetails();
          setEditDetails(NULL);
          refresh();
          successToast(
            editDetails
              ? 'Card has been updated successfully.'
              : 'Card has been created successfully.'
          );
          return setButtonLoading(false);
        }
        setButtonLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setButtonLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Box>
      <Form onSubmit={formik.handleSubmit} noValidate>
        <FocusError formik={formik} />
        <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
            <Typography variant='h2'>
              {editDetails ? 'Edit' : 'Add'} Card
            </Typography>
          </Grid>
          <Grid
            size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
            gap={1.3}
            sx={StatusSectionStyled}
          >
            <Button
              type={BUTTON_TYPE.SUBMIT}
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text={editDetails ? 'Update' : 'Create'}
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              loading={buttonLoading}
              width={85}
            />
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Reset'
              backgroundColor='var(--color-button-background-secondary)'
              textColor='var(--color-button-text-secondary)'
              borderColor='var(--color-button-background-secondary)'
              onClick={() => {
                clearFormDetails();
                setEditDetails(NULL);
              }}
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
            type='number'
            name='orderNumber'
            label='Order Number'
            maxLength={9}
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
        </Box>
      </Form>
    </Box>
  );
};

export default AddCard;
