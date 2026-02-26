'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import useLangTranslation from '@/contexts/useLangTranslation';
import { singleActivityReviewData } from '@/redux/actions/oragnizationActions/forms';
import Typography from '@mui/material/Typography';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import ApprovalDialog from '../../components/ApprovalDialog';
import { amountFormatter } from '@common/helpers/setCurrency';
import _size from 'lodash/size';
import {
  EMPTY_FIELD,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import FallbackImage from '@/components/FallBackImage';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import ViewPrivateFileSection from '@/components/UploadedFileView/viewPrivateFileSection';

const ViewSubmittedForm = () => {
  const { getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Forms'],
    },
  });
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submittedFormData, setSubmittedFormData] = useState<any>();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { id } = useParams<any>();
  const editId = _size(id) > 0 ? id[0] : NULL;
  const [approvalPopup, setApprovalPopup] = useState(false);
  const [declinePopup, setDeclinePopup] = useState(false);
  const [Downlaod, setDownload] = useState<boolean>(false);

  const getSingleReviewData = async (id: any) => {
    setLoading(true);
    const res = await singleActivityReviewData(
      getOneQuery,
      { id, org_id: user?.org_id },
      true
    );
    if (res?.success === 1) {
      setSubmittedFormData(res?.data);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (editId) {
      getSingleReviewData(parseInt(editId));
    }
  }, [editId]);

  const handleClosePopup = (type?: any) => {
    setApprovalPopup(false);
    setDeclinePopup(false);
    if (type === 'save') {
      router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW);
    }
  };

  return (
    <Fragment>
      {approvalPopup && (
        <ApprovalDialog
          open={approvalPopup}
          handleClose={handleClosePopup}
          type='Approved'
          data={submittedFormData}
        />
      )}
      {declinePopup && (
        <ApprovalDialog
          open={declinePopup}
          handleClose={handleClosePopup}
          type='Declined'
          data={submittedFormData}
        />
      )}
      <PageContainer
        moduleTitle='Forms'
        pageTitle='View Submitted Form'
        plugin='Reimbursements'
      >
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Title')}
            </Typography>
            <Typography>
              {submittedFormData?.createForm?.title || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Activity')}
            </Typography>
            <Typography>
              {submittedFormData?.activity?.activity_name || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Completion Date')}
            </Typography>
            <Typography>
              {submittedFormData?.activity_date || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Submitted Date')}
            </Typography>
            <Typography>
              {submittedFormData?.added_date || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Attachment')}
            </Typography>
            <ViewPrivateFileSection
              type={PRIVATE_BUCKET_IMAGE_TYPE.REIMBURSEMENT_FORM}
              fileUrl={submittedFormData?.attachments}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Approval')}
            </Typography>
            <Typography>
              {submittedFormData?.approval_type === 1
                ? t('Auto')
                : submittedFormData?.approval_type === 0
                ? t('Manual')
                : EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Status')}
            </Typography>
            <Typography>
              {submittedFormData?.status === 0
                ? 'Pending Review'
                : submittedFormData?.status === 2 &&
                  submittedFormData?.approval_type === 1
                ? 'Auto Not Approved'
                : submittedFormData?.status === 2 &&
                  submittedFormData?.approval_type === 0
                ? 'Not Approved'
                : submittedFormData?.status === 1 &&
                  submittedFormData?.approval_type === 1
                ? 'Auto Approved'
                : submittedFormData?.status === 1 &&
                  submittedFormData?.approval_type === 0
                ? 'Approved'
                : EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Reimbursement')}
            </Typography>
            <Typography>
              {amountFormatter(submittedFormData?.reim_amount || 0)}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12 }}>
            <Typography
              variant='caption'
              color={'var(--placeholder-text-color)'}
            >
              {t('Notes')}
            </Typography>
            <Typography>{submittedFormData?.notes || EMPTY_FIELD}</Typography>
          </Grid>
        </Grid>
        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {(submittedFormData?.status === 2 ||
            submittedFormData?.status === 0) && (
            <Button
              onClick={() => {
                setApprovalPopup(!approvalPopup);
              }}
              loading={loading}
              text={'Approve'}
            />
          )}
          {(submittedFormData?.status === 1 ||
            submittedFormData?.status === 0) && (
            <Button
              text={'Decline'}
              onClick={() => {
                setDeclinePopup(!declinePopup);
              }}
              backgroundColor={'#F1416C'}
              borderColor={'#F1416C'}
            />
          )}
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => {
              router.push(ORG_ROUTE.REIMBURSEMENTS_ACTIVITY_REVIEW);
            }}
          />
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ViewSubmittedForm, modulesAccess.forms);
