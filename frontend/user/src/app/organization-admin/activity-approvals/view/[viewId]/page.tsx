'use client';

import Button from '@/components/Button';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useParams, useRouter } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import Grid from '@mui/material/Grid';
import {
  EMPTY_FIELD,
  NULL,
  PRIVATE_BUCKET_IMAGE_TYPE,
} from '@common/constants/defaults';
import {
  getOneActivities,
  activitiesStatusUpdate,
} from '@/redux/actions/oragnizationActions/myPlans';
import ViewMore from '@/components/ViewMore';
import { checkImageURL } from '@common/helpers/defaults';
import useAuth from '@/contexts/useAuth';
import WithRole from '@/utils/withRole';
import FallbackImage from '@/components/FallBackImage';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import useLangTranslation from '@/contexts/useLangTranslation';

const ViewActivity = () => {
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'ActivityApproval'],
    },
  });
  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [viewData, setViewData] = useState<any>();
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const { viewId } = useParams<any>();
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [type, setType] = useState<any>(null);
  const successToast = useErrorToast('success');

  const getSingleReviewData = async (id: any) => {
    setLoading(true);
    const res = await getOneActivities(getOneQuery, {
      id,
      org_id: user.org_id,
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
    setType(NULL);
  };

  const handleStatusUpdate = async () => {
    setUpdateLoading(true);

    const payload = {
      id: viewId,
      status: type === 'approve' ? 1 : 2,
    };

    const res = await activitiesStatusUpdate(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      router.push(ORG_ROUTE.ACTIVITY_APPROVALS);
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
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClosePopup}
          description={
            type === 'approve'
              ? 'Are you sure that you want to Approve this Form?'
              : 'Are you sure that you want to Decline this Form?'
          }
          action={handleStatusUpdate}
        />
      )}
      <PageContainer
        moduleTitle='Activity Approval'
        pageTitle='View Submitted Form'
        loading={loading}
        plugin='Myplan'
      >
        <Grid container spacing={'16px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('User Code')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.users?.code || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('User Name')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.users?.username || EMPTY_FIELD}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={'16px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Name')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.users?.full_name || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Plan Name')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.mp?.name || EMPTY_FIELD}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={'16px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Block Name')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.mb?.name || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Activity Name')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.aac?.name ||
                viewData?.ac?.activity_name ||
                EMPTY_FIELD}
            </Typography>
          </Grid>
        </Grid>
        <Grid container spacing={'16px'}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Submitted Date')}
            </Typography>
            <Typography fontWeight={400}>
              {viewData?.created || EMPTY_FIELD}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant='caption'
              fontWeight={400}
              color={'var(--placeholder-text-color)'}
            >
              {t('Status')}
            </Typography>
            <Typography fontWeight={400}>
              {`${
                viewData?.status === 0
                  ? t('Pending')
                  : viewData?.status === 2
                  ? t('Decline')
                  : viewData?.status === 1
                  ? t('Approved')
                  : EMPTY_FIELD
              }${viewData?.mac?.type !== 3 ? ' - A' : ''}`}
            </Typography>
          </Grid>
          {viewData?.image && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant='caption'
                fontWeight={400}
                color={'var(--placeholder-text-color)'}
              >
                {t('Upload Image')}
              </Typography>
              <FallbackImage
                bucketImaga={viewData?.image}
                type={
                  PRIVATE_BUCKET_IMAGE_TYPE.MY_PLAN_ON_SCREEN_SHOT_UPLOAD_IMAGE
                }
                alt='attachments'
                width={150}
                height={150}
                className='image-border-radius-12 image-width-auto-max-width'
                userId={viewData?.user_id}
              />
            </Grid>
          )}
          {viewData?.notes && viewData?.notes !== '' && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                variant='caption'
                fontWeight={400}
                color={'var(--placeholder-text-color)'}
              >
                {t('Upload Note')}
              </Typography>
              <ViewMore description={viewData?.notes || EMPTY_FIELD} />
            </Grid>
          )}
        </Grid>

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          {viewData?.status === 0 && (
            <Fragment>
              <Button
                onClick={() => {
                  setOpenUpdateStatusModal(!updateStatusModal);
                  setType('approve');
                }}
                loading={loading}
                text={'Approve'}
              />
              <Button
                text={'Decline'}
                onClick={() => {
                  setOpenUpdateStatusModal(!updateStatusModal);
                  setType('decline');
                }}
                backgroundColor={'#F1416C'}
                borderColor={'#F1416C'}
              />
            </Fragment>
          )}
          <Button
            className='outline-primary'
            text={'Cancel'}
            onClick={() => {
              router.push(ORG_ROUTE.ACTIVITY_APPROVALS);
            }}
          />
        </Stack>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(ViewActivity, modulesAccess.activityApprovals);
