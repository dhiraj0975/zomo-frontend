'use client';

// React and State Management
import { useState } from 'react';
import { useFormik } from 'formik';

// Validation
import * as Yup from 'yup';

// Components
import Button from '@/components/Button';
import Input from '@/components/Input/index';
import SelectBox from '@/components/SelectBox';
import TextFormatter from '@/components/TextFormatter';

// Material-UI
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';

// Utilities
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  BUTTON_TYPE,
  EMPTY_ARRAY,
  SCREEN_SOLUTION,
} from '@common/constants/defaults';

// Contexts

// Styles
import { Form } from '@/styles/common';
import useMediaQuery from '@mui/material/useMediaQuery';

const ComposeMailForm = ({ onClose }: any) => {
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [ccInput, setCCInput] = useState(false);
  const [bccInput, setBCCInput] = useState(false);

  const validationSchema = Yup.object().shape({
    to_mail: Yup.array()
      .required('To is required.')
      .min(1, 'Please select at least one Mail.'),
    subject: Yup.string().required('Subject is required'),
  });

  const initialValues = {
    to_mail: EMPTY_ARRAY,
    subject: '',
    message: '',
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        successToast('Mail sent successfully');
        onClose();
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  const toggleCCInput: any = () => {
    setCCInput(!ccInput);
    formik.setFieldValue('cc_mail', []);
  };
  const toggleBCCInput: any = () => {
    setBCCInput(!bccInput);
    formik.setFieldValue('bcc_mail', []);
  };

  return (
    <div>
      <Form onSubmit={formik.handleSubmit}>
        <Grid
          container
          spacing={2}
          columns={
            isMobile ? { xs: 4, sm: 8, md: 12 } : { xs: 12, sm: 12, md: 12 }
          }
        >
          <Grid size={{ xs: 8 }}>
            <SelectBox
              list={[
                { id: 1, name: 'Sumeet@gmail.com' },
                { id: 2, name: 'Sahil@gmail.com' },
                { id: 3, name: 'Rahul@gmail.com' },
                { id: 4, name: 'Raj@gmail.com' },
                { id: 5, name: 'Rohit@gmail.com' },
              ]}
              formik={formik}
              name='to_mail'
              label='To'
              placeHolder='-Select-'
              optionKey='name'
              mb={15}
              multiple
              required
            />
          </Grid>
          <Grid size={{ xs: 2 }} paddingTop={isMobile ? '0px !important' : ''}>
            <Button
              type={BUTTON_TYPE.BUTTON}
              text='CC'
              width='100%'
              height={isMobile ? 40 : 53}
              onClick={() => toggleCCInput()}
            />
          </Grid>
          <Grid size={{ xs: 2 }} paddingTop={isMobile ? '0px !important' : ''}>
            <Button
              type={BUTTON_TYPE.BUTTON}
              text='BCC'
              width='100%'
              height={isMobile ? 40 : 53}
              onClick={() => toggleBCCInput()}
            />
          </Grid>
          {ccInput && (
            <Grid size={{ xs: 12 }}>
              <SelectBox
                list={[
                  { id: 1, name: 'Sumeet@gmail.com' },
                  { id: 2, name: 'Sahil@gmail.com' },
                  { id: 3, name: 'Rahul@gmail.com' },
                  { id: 4, name: 'Raj@gmail.com' },
                  { id: 5, name: 'Rohit@gmail.com' },
                ]}
                formik={formik}
                name='cc_mail'
                label='CC'
                placeHolder='-Select-'
                optionKey='name'
                mb={15}
                multiple
                required
              />
            </Grid>
          )}
          {bccInput && (
            <Grid size={{ xs: 12 }}>
              <SelectBox
                list={[
                  { id: 1, name: 'Sumeet@gmail.com' },
                  { id: 2, name: 'Sahil@gmail.com' },
                  { id: 3, name: 'Rahul@gmail.com' },
                  { id: 4, name: 'Raj@gmail.com' },
                  { id: 5, name: 'Rohit@gmail.com' },
                ]}
                formik={formik}
                name='bcc_mail'
                label='BCC'
                placeHolder='-Select-'
                optionKey='name'
                mb={15}
                multiple
                required
              />
            </Grid>
          )}
          <Grid size={{ xs: 12 }}>
            <Input formik={formik} label='Subject' name='subject' />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextFormatter
              formik={formik}
              name={'message'}
              value={formik?.values?.message}
              label='Message'
              placeholder='Compose your mail here'
            />
          </Grid>
        </Grid>

        <Box marginTop={2} textAlign='right'>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading}
            text='Send'
            width={119}
            mr={10}
          />
        </Box>
      </Form>
    </div>
  );
};

export default ComposeMailForm;
