// Libraries
import { useRef, useState } from 'react';
import { useFormik } from 'formik';
import _find from 'lodash/find';
import * as Yup from 'yup';

// Common Components
import { Form } from '@/styles/common';
import Modal from '@/components/Modal';
import Input from '@/components/Input';

// Utils
import { EMPTY_STRING, NULL, UNDEFINED } from '@common/constants/defaults';
import { formatCurrencyIntoNumber } from '@common/helpers/setCurrency';

// Icons
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';

const AddReasonModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  submitReason,
}: any) => {
  const buttonRef: any = useRef(NULL);

  const [initialValues] = useState<any>({
    amount: EMPTY_STRING,
    reason: EMPTY_STRING,
  });

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const formik = useFormik({
    initialValues,
    validationSchema:
      recordId?.status === 1 &&
      Yup.object().shape({
        amount: Yup.number()
          .min(0, 'Amount cannot be negative')
          .max(999999, 'Amount cannot exceed 6 digits'),
      }),

    onSubmit: async (values) => {
      submitReason({
        amount: values?.amount
          ? formatCurrencyIntoNumber(values?.amount)
          : UNDEFINED,
        reason: values?.reason,
        status: recordId?.status,
      });
    },
  });

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={recordId?.userName}
      yesButtonText={recordId?.status === 1 ? 'Approve' : 'Decline'}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          {recordId?.status === 1 && (
            <Input
              formik={formik}
              name='amount'
              label='Actual Amount Reimbursed'
              showStartIcon={<AttachMoneyOutlinedIcon />}
              marginBottom={15}
              type='number'
              minValue={0}
            />
          )}
          <Input
            formik={formik}
            type='textarea'
            name='reason'
            label='Comment'
            maxRows={5}
            height={150}
            multiline
          />
          <button ref={buttonRef} type='submit' className='hide' />
        </Form>
      }
    />
  );
};

export default AddReasonModal;
