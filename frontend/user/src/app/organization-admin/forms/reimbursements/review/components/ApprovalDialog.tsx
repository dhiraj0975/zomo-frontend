import React, { Fragment, useState } from 'react';
import Button from '@/components/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import {
  BUTTON_TYPE,
  EMPTY_STRING,
  SCREEN_SOLUTION,
  UNDEFINED,
} from '@common/constants/defaults';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from '@/contexts/LangContext';
import { ApprovedSvg, DeclinedSvg } from '@/components/Dialog/StatusSvg';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import ControlledCheckbox from '@/components/CheckBox';
import { useFormik } from 'formik';
import Input from '@/components/Input';
import {
  multipleActivityReviewUpdate,
  updateActivityReview,
} from '@/redux/actions/oragnizationActions/forms';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { formatCurrencyIntoNumber } from '@common/helpers/setCurrency';
import { useApiQueries } from '@/api';
import * as Yup from 'yup';

interface CommentPopProps {
  open: boolean;
  handleClose: (type?: any) => void;
  modalType?: string;
  type: string;
  data: any;
}

const ApprovalDialog: React.FC<CommentPopProps> = ({
  open,
  handleClose,
  modalType,
  type,
  data,
}) => {
  const { addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const isMobile = useMediaQuery(SCREEN_SOLUTION.MOBILE);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const formik = useFormik({
    initialValues: {
      approvalComment: 0,
      approve_reim_amount: EMPTY_STRING,
      comment: EMPTY_STRING,
    },
    validationSchema: Yup.object().shape({
      approve_reim_amount: Yup.number()
        .typeError(t('Amount must be a number'))
        .when('approvalComment', (approvalComment, schema) => {
          if (
            type === 'Approved' &&
            modalType !== 'multiple' &&
            approvalComment &&
            approvalComment[0] === 1
          ) {
            return schema
              .required(t('Amount is required'))
              .min(0, t('Amount cannot be negative'))
              .max(999999, t('Amount cannot exceed 6 digits'));
          }

          return schema.notRequired();
        }),
    }),
    onSubmit: (values: any) => {
      if (modalType === 'multiple') {
        const payload = {
          id: data?.join(','),
          decline_reason: values.comment,
        };
        multipleApproved(payload);
      } else {
        const payload = {
          id: data?.id,
          activity_id: data?.activity_id,
          form_id: data?.form_id,
          status: type === 'Approved' ? 1 : 2,
          approve_reim_amount:
            type === 'Approved'
              ? values?.approve_reim_amount
                ? formatCurrencyIntoNumber(values?.approve_reim_amount)
                : UNDEFINED
              : UNDEFINED,
          decline_reason: values.comment,
        };
        addAndUpdateActivity(payload);
      }
    },
  });

  const addAndUpdateActivity = async (payload: any) => {
    setLoading(true);

    const res = await updateActivityReview(addUpdateQuery, payload, true);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose('save');
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const multipleApproved = async (payload: any) => {
    setLoading(true);

    const res = await multipleActivityReviewUpdate(
      addUpdateQuery,
      payload,
      true
    );
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose('save');
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <Fragment>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        className='dialog-popup'
      >
        <DialogContent
          sx={{
            minWidth: '300px',
            width: isMobile ? '200px' : '547px',
            overflowY: 'unset',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: '16px',
              right: isMobile ? '27%' : '37%',
            }}
          >
            {type === 'Approved' ? (
              <ApprovedSvg fillColor='var(--theme-color)' />
            ) : (
              <DeclinedSvg fillColor='var(--theme-color)' />
            )}
          </Box>
          {modalType === 'multiple' ? (
            <Box
              component={'form'}
              sx={{
                backgroundColor: 'var(--card-background-color)',
                borderRadius: '8px',
                padding: '24px',
                marginTop: '75px',
              }}
              onSubmit={formik.handleSubmit}
            >
              <DialogContentText
                id='alert-dialog-description'
                mt={'40px'}
                component={'div'}
              >
                <ControlledCheckbox
                  formik={formik}
                  name={'approvalComment'}
                  label={'Comment'}
                  tooltip={false}
                />
                {formik.values.approvalComment === 1 && (
                  <Stack direction={'column'} gap={'9px'} mt={'14px'}>
                    <Typography fontWeight={500}>{t('Comment')}</Typography>
                    <Input
                      required
                      formik={formik}
                      type='textarea'
                      name='comment'
                      maxRows={5}
                      height={'auto'}
                      minHeight={'120px'}
                      mb={'0'}
                      multiline
                    />
                  </Stack>
                )}
              </DialogContentText>
              <Stack
                direction={'row'}
                mt={'24px'}
                gap={'14px'}
                flexWrap={'wrap'}
              >
                {type === 'Approved' ? (
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    formik={formik}
                    effect='progress'
                    text={'Approve'}
                  />
                ) : (
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    text={'Decline'}
                    loading={loading}
                    formik={formik}
                    effect='progress'
                    backgroundColor={'#F1416C'}
                    borderColor={'#F1416C'}
                  />
                )}
                <Button
                  className='outline-primary'
                  text={'Cancel'}
                  onClick={handleClose}
                />
              </Stack>
            </Box>
          ) : (
            <Box
              component={'form'}
              sx={{
                backgroundColor: 'var(--card-background-color)',
                borderRadius: '8px',
                padding: '24px',
                marginTop: '75px',
              }}
              onSubmit={formik.handleSubmit}
            >
              <Typography
                variant='h2'
                fontWeight={500}
                color='textPrimary'
                mt={'75px'}
              >
                {data?.user?.full_name}
              </Typography>
              <Typography variant='caption' mt={1}>
                {data?.createForm?.title}
              </Typography>
              <Typography mt={1} mb={'26px'}>
                {t('Submitted Date')} : {data?.added_date}
              </Typography>

              <DialogContentText
                id='alert-dialog-description'
                component={'div'}
              >
                <ControlledCheckbox
                  formik={formik}
                  name={'approvalComment'}
                  label={'Comment'}
                  tooltip={false}
                />
                {formik.values.approvalComment === 1 && (
                  <Stack direction={'column'} gap={'9px'} mt={'14px'}>
                    {type === 'Approved' && (
                      <Input
                        formik={formik}
                        type='number'
                        name='approve_reim_amount'
                        label='Actual Approved Amount ($)'
                        mb={0}
                        minValue={0}
                        required
                      />
                    )}
                    <Typography fontWeight={500}>{t('Comment')}</Typography>
                    <Input
                      required
                      formik={formik}
                      type='textarea'
                      name='comment'
                      maxRows={5}
                      height={'auto'}
                      minHeight={'120px'}
                      mb={'0'}
                      multiline
                    />
                  </Stack>
                )}
              </DialogContentText>
              <Stack
                direction={'row'}
                mt={'24px'}
                gap={'14px'}
                flexWrap={'wrap'}
              >
                {type === 'Approved' ? (
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    loading={loading}
                    formik={formik}
                    effect='progress'
                    text={'Approve'}
                    width='fit-content'
                  />
                ) : (
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    text={'Decline'}
                    loading={loading}
                    formik={formik}
                    effect='progress'
                    backgroundColor={'#F1416C'}
                    borderColor={'#F1416C'}
                    width='fit-content'
                  />
                )}
                <Button
                  className='outline-primary'
                  text={'Cancel'}
                  onClick={handleClose}
                  width='fit-content'
                />
              </Stack>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Fragment>
  );
};

export default ApprovalDialog;
