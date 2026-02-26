'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import Typography from '@mui/material/Typography';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import _trim from 'lodash/trim';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _size from 'lodash/size';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';
import {
  getOneUserCovidPassport,
  updateCovidPassportStatus,
} from '@/redux/actions/oragnizationActions/covid';
import useAuth from '@/contexts/useAuth';
import {
  PRIVATE_BUCKET_IMAGE_TYPE,
  EMPTY_FIELD,
} from '@common/constants/defaults';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';

const ViewSubmittedForm = () => {
  const { addUpdateQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [viewData, setViewData] = useState<any>();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { viewId } = useParams<any>();
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(null);
  const successToast = useErrorToast('success');

  const [fileDownload, setFileDownload] = useState<boolean>(false);
  const [downloadButtonLoading, setDownloadButtonLoading] =
    useState<boolean>(false);

  const getSingleReviewData = async (id: any) => {
    setLoading(true);
    const res = await getOneUserCovidPassport(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setViewData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (viewId) {
      getSingleReviewData(viewId);
    }
  }, [viewId]);

  const handleClosePopup = () => {
    setOpenUpdateStatusModal(false);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: viewId,
      org_id: user.org_id,
      approval_status: status,
    };

    const res = await updateCovidPassportStatus(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.COVID_19_PASSPORT);
      setStatus(null);
      setOpenUpdateStatusModal(false);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  return (
    <Fragment>
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title={
            status === 1 ? 'Approval Confirmation' : 'Decline Confirmation'
          }
          loading={updateLoading}
          toggle={handleClosePopup}
          description={
            status === 1
              ? 'Are you sure that you want to Approve this Form?'
              : 'Are you sure that you want to Decline this Form?'
          }
          action={handleStatusUpdate}
        />
      )}
      <PageContainer
        moduleTitle='COVID-19'
        pageTitle='View Submitted Form'
        plugin='Covid'
      >
        <Stack
          direction='row'
          justifyContent={'space-between'}
          flexWrap={'wrap'}
        >
          <Stack direction='column' minWidth={'50%'}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Title')}
            </Typography>
            <Typography>{viewData?.title || EMPTY_FIELD}</Typography>
          </Stack>
          <Stack direction='column' minWidth={'50%'}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Submitted Date')}
            </Typography>
            <Typography>{viewData?.created || EMPTY_FIELD}</Typography>
          </Stack>
        </Stack>
        <Stack
          direction='row'
          justifyContent={'space-between'}
          flexWrap={'wrap'}
        >
          <Stack direction='column' minWidth={'50%'}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Attachment')}
            </Typography>
            <ViewPrivateFileSection
              type={PRIVATE_BUCKET_IMAGE_TYPE.COVID_PASSPORT}
              fileUrl={viewData?.attachment}
            />
          </Stack>
          <Stack direction='column' minWidth={'50%'}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Status')}
            </Typography>
            <Typography>
              {viewData?.approval_status === 1
                ? t('Approved')
                : viewData?.approval_status === 2
                ? t('Declined')
                : t('Pending Review')}
            </Typography>
          </Stack>
        </Stack>
        <Stack direction='column' minWidth={'50%'}>
          <Typography variant='caption' color={'var(--placeholder-text-color)'}>
            {t('Notes')}
          </Typography>
          <Typography>
            {viewData?.description && viewData?.description !== 'null'
              ? viewData?.description
              : EMPTY_FIELD}
          </Typography>
        </Stack>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {(viewData?.approval_status === 2 ||
            viewData?.approval_status === 0) && (
            <Button
              onClick={() => {
                setStatus(1);
                setOpenUpdateStatusModal(!updateStatusModal);
              }}
              loading={loading}
              text={'Approve'}
            />
          )}
          {(viewData?.approval_status === 1 ||
            viewData?.approval_status === 0) && (
            <Button
              text={'Decline'}
              onClick={() => {
                setStatus(2);
                setOpenUpdateStatusModal(!updateStatusModal);
              }}
              backgroundColor={'#F1416C'}
              borderColor={'#F1416C'}
            />
          )}
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => {
              router.push(ORG_ROUTE.COVID_19_PASSPORT);
            }}
          />
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ViewSubmittedForm, modulesAccess.covid);
