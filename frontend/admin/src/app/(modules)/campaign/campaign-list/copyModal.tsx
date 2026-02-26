// Libraries
import * as Yup from 'yup';
import { useRef, useState, Fragment } from 'react';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import Typography from '@mui/material/Typography';
import _find from 'lodash/find';

// Common Components
import { Form } from '@/styles/common';
import SelectBox from '@/components/SelectBox';
import Modal from '@/components/Modal';
import RadioGroupButtons from '@/components/RadioButton/groupButtons';

// Utils
import { NULL, UNDEFINED } from '@common/constants/defaults';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { campaignCheckList } from './mockData';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setOrganizationsList } from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

const CopyCampaignModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  setCampaignsListRefetch,
}: any) => {
  const buttonRef: any = useRef(NULL);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');

  const { addUpdateQuery, getListQuery } = useApiQueries();
  const router = useRouter();
  const dispatch = useDispatch();
  const { isLoading, organizationsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);
  const [initialValues] = useState<any>({
    copyType: campaignCheckList?.copyType[0],
    organization: NULL,
  });

  const closeModel = () => {
    formik.resetForm();
    setRecordId(NULL);
    toggle();
  };

  const validationSchema = Yup.object().shape({
    organization: Yup.object().when('copyType', (condition, schema) =>
      condition[0]?.value === 2
        ? schema.required('Organization is required.')
        : schema.notRequired()
    ),
  });

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        const response: any = await addUpdateQuery(
          '/incentive/campaign/copy',
          {
            id: recordId?.id,
            org_id: values?.organization?.id || UNDEFINED,
            copy_type: values?.copyType?.value,
          },
          'put'
        );
        if (response?.data?.success) {
          setLoading(false);
          closeModel();
          successToast('Campaign has been copied successfully.');
          setCampaignsListRefetch();
          return router.push(
            `/campaign/campaign-list/add/${response?.data?.data?.campaign_id}`
          );
        }
        setLoading(false);
        serverErrorToast(response);
      } catch (error) {
        setLoading(false);
        return serverErrorToast(error);
      }
    },
  });

  return (
    <Modal
      open={openModal}
      width={600}
      onClose={closeModel}
      onSave={() => buttonRef.current.click()}
      title={recordId?.campaignName}
      yesButtonText='Save'
      yesButtonLoading={loading}
      content={
        <Form onSubmit={formik.handleSubmit} noValidate>
          <RadioGroupButtons
            list={campaignCheckList?.copyType}
            checked={formik?.values?.copyType}
            onClick={(value: any) => formik.setFieldValue('copyType', value)}
            marginBottom={2}
          />
          {formik?.values?.copyType?.value === 2 && (
            <Fragment>
              <Typography color='var(--color-text-error)' marginBottom={2}>
                Please note that this will only replicate global activities and
                not organization-specific ones. Before proceeding, please
                confirm that this meets your requirements.
              </Typography>
              <SelectBox
                list={organizationsList}
                formik={formik}
                name='organization'
                label='Select Organization'
                placeHolder='-Select Organization-'
                onDropdownOpen={() =>
                  dispatch(setOrganizationsList(getListQuery))
                }
                optionKey='company_name'
                loading={isLoading === 'organizations'}
                marginBottom={15}
                required
              />
            </Fragment>
          )}
          {!loading && (
            <button ref={buttonRef} type='submit' className='hide' />
          )}
        </Form>
      }
    />
  );
};

export default CopyCampaignModal;
