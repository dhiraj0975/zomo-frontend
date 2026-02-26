import { useApiQueries } from '@/api';
import { deleteDashboardSettings } from '@/redux/actions/oragnizationActions/themeSettings';
import { UNDEFINED } from '@common/constants/defaults';
import React, { Fragment, useState } from 'react';
import ConfirmationModal from '../Modal/ConfirmtionModal';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import ActionButton from '@/components/Table/actionButton';
import ReplayIcon from '@mui/icons-material/Replay';

const ResetSettings = ({ id }: any) => {
  const { deleteQuery } = useApiQueries();
  const [resetModal, setResetModal] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();

  const handleReset = async () => {
    setResetLoading(true);
    const res = await await deleteDashboardSettings(deleteQuery, {
      reference_id: id || UNDEFINED,
    });
    if (res?.success === 1) {
      successToast(res.message);
      setResetModal(false);
    } else {
      serverErrorToast(res);
    }
    setResetLoading(false);
  };

  return (
    <Fragment>
      {resetModal && (
        <ConfirmationModal
          openModal={resetModal}
          title='Reset Dashboard Settings'
          loading={resetLoading}
          toggle={() => setResetModal(false)}
          description='Are you sure that you want to reset dashboard settings?'
          action={handleReset}
        />
      )}
      <ActionButton
        icon={
          <ReplayIcon
            sx={{
              fontSize: '18px',
            }}
          />
        }
        title='Reset Dashboard'
        onClick={() => setResetModal(true)}
      />
    </Fragment>
  );
};

export default ResetSettings;
