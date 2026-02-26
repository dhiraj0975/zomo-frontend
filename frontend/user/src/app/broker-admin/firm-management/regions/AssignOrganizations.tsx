// Libraries
import React, { useState } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import Stack from '@mui/material/Stack';

// Common Components
import Button from '@/components/Button';
import ModalStyled from '@/components/Modal';
import SelectBox from '@/components/SelectBox';

// Utils
import { getMultipleSelectBoxIds } from '@common/helpers/defaults';
import { BUTTON_TYPE, EMPTY_ARRAY, NULL } from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Redux
import {
  getBrokersList,
  assignBrokers,
} from '@/redux/actions/brokerActions/firmManagement';

// API
import { useApiQueries } from '@/api';
import useAuth from '@/contexts/useAuth';

const AssignOrganizations = ({
  openModal,
  toggle,
  selectedRegion,
  setSelectedUser,
  refresh,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const { user } = useAuth();

  const [buttonLoading, setButtonLoading] = useState(false);
  const [listingLoading, setListingLoading] = useState(false);
  const [brokersList, setBrokersList] = useState<any[]>(EMPTY_ARRAY);
  const [initialValues] = useState({
    organizations: EMPTY_ARRAY,
  });

  const getBrokers = async () => {
    setListingLoading(true);
    const response = await getBrokersList(getListQuery, {
      region_id: selectedRegion?.id,
      assign_org: user.assign_org,
      type: 'assignedorg',
    });
    if (response?.success === 1) {
      setBrokersList(response?.data?.Company);
    } else {
      serverErrorToast(response);
    }
    setListingLoading(false);
  };

  const validationSchema = Yup.object().shape({
    organizations: Yup.array()
      .required('Organization is required.')
      .min(1, 'Please select at least one organization.'),
  });

  const closeModel = () => {
    toggle();
    setSelectedUser(NULL);
    formik.resetForm();
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      setButtonLoading(true);
      const payload = {
        region_id: selectedRegion?.id,
        region_admin: selectedRegion?.regionalAdmin,
        assign_orgs: getMultipleSelectBoxIds(values?.organizations),
        type: 'assignOrg',
        assign_org: user.assign_org,
      };
      const response = await assignBrokers(addUpdateQuery, payload);
      if (response?.success) {
        successToast(response?.message);
        closeModel();
        refresh();
      } else {
        serverErrorToast(response);
      }
      setButtonLoading(false);
    },
  });

  return (
    <ModalStyled
      open={openModal}
      width={800}
      onClose={closeModel}
      title={`Assign Organizations To ${selectedRegion?.regionName} Region`}
    >
      <Stack
        component='form'
        onSubmit={formik.handleSubmit}
        direction='column'
        gap='16px'
      >
        <SelectBox
          list={brokersList}
          formik={formik}
          name='organizations'
          label='Select Organizations'
          value={formik?.values?.organizations}
          onDropdownOpen={getBrokers}
          optionKey='name'
          loading={listingLoading}
          mb='0'
          multiple
          required
        />
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={buttonLoading}
            formik={formik}
            effect='progress'
            text='Assign Organizations'
            width={119}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={closeModel}
          />
        </Stack>
      </Stack>
    </ModalStyled>
  );
};

export default AssignOrganizations;
