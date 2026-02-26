'use client';

// Libraries
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import clsx from 'clsx';

// Common Components
import Button from '@/components/Button';
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';

// Utils
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  APPROVAL_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { reviewAdd } from '@/utils/breadcrumbList';
import { getFileNameFromUrl } from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { downloadDocument } from '@common/helpers/document';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setReviewListRefetch } from '@/redux/slices/activityTrackerSlice';

// API
import { useApiQueries } from '@/api';
import { endpoints } from '@/api/endpoints';

const ActivityView = () => {
  const params = useParams<{ reviewId: string }>();
  const reviewId = params?.reviewId ? parseInt(params?.reviewId) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  useBreadcrumb('Activity Tracker', reviewAdd);
  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState(EMPTY_STRING);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [reviewDetails, setReviewDetails] = useState<object | any>(NULL);
  const [buttonLoading, setButtonLoading] = useState<boolean | string>(false);

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'ID',
        value: reviewId,
      },
      {
        id: 2,
        title: 'Full Name',
        value: data?.user?.full_name || EMPTY_FIELD,
      },
      {
        id: 3,
        title: 'Title',
        value: data?.createForm?.title || EMPTY_FIELD,
      },
      {
        id: 4,
        title: 'Organization',
        value: data?.company?.company_name || EMPTY_FIELD,
      },
      {
        id: 5,
        title: 'Activity',
        value: data?.activity?.activity_name || EMPTY_FIELD,
      },
      {
        id: 6,
        title: 'Submitted Date',
        value: setDateFormat(data?.added_date),
      },
      {
        id: 7,
        title: 'Attachment',
        value: data?.attachments
          ? getFileNameFromUrl(data?.attachments)
          : EMPTY_FIELD,
      },
      {
        id: 8,
        title: 'Notes',
        value: data?.notes || EMPTY_FIELD,
      },
      {
        id: 9,
        title: 'Approval',
        value:
          data?.approval_type === 1 ? APPROVAL_TYPE.AUTO : APPROVAL_TYPE.MANUAL,
      },
      {
        id: 10,
        title: 'Status',
        value: (() => {
          const { status, approval_type } = data || {};

          if (status === 0) {
            return 'Pending Review';
          }

          if (approval_type === 1 && status !== 2) {
            return 'Auto Approved';
          }

          if (status === 2) {
            return `${approval_type === 1 ? 'Auto ' : ''}Not Approved`;
          }

          return 'Approved';
        })(),
      },
    ]);
  };

  const getReviewDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        endpoints?.activityTracker?.review?.getOne,
        {
          id: reviewId,
        }
      );
      if (response?.data?.success) {
        setReviewDetails(response?.data?.data);
        setDefaultViewList(response?.data?.data);
        return setLoading(false);
      }
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!reviewId) {
      setLoading(true);
      return errorToast('Review id is required.');
    }
    getReviewDetails();
  }, []);

  const save = async (status: number) => {
    try {
      const response: any = await addUpdateQuery(
        endpoints?.activityTracker?.review?.update,
        {
          id: reviewDetails?.id,
          form_id: reviewDetails?.form_id,
          activity_id: reviewDetails?.activity_id,
          status,
        },
        'put'
      );
      if (response?.data?.success) {
        setRecordId(EMPTY_STRING);
        successToast(
          `Form has been ${
            status === 1 ? 'approved' : 'declined'
          } successfully.`
        );
        dispatch(setReviewListRefetch(true));
        return router.push(
          `/activity-tracker/review${tableFilter?.review || EMPTY_STRING}`
        );
      }
      setRecordId(EMPTY_STRING);
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setButtonLoading(false);
      return serverErrorToast(error);
    }
  };

  const submit = () => {
    if (recordId === 'Approve') {
      setButtonLoading('approve');
      setChangeStatusModal(!changeStatusModal);
      save(1);
    } else {
      setButtonLoading('decline');
      setChangeStatusModal(!changeStatusModal);
      save(2);
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <ChangeStatusModal
        openModal={changeStatusModal}
        toggle={() => setChangeStatusModal(!changeStatusModal)}
        changeStatus={submit}
        setRecordId={setRecordId}
        title='review'
      />
      <Meta title='Review' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>View Submitted Form</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          {(reviewDetails?.status === 0 || reviewDetails?.status === 2) && (
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Approve'
              backgroundColor='var(--color-button-background-alt)'
              borderColor='var(--color-button-background-alt)'
              onClick={() => {
                setRecordId('Approve');
                setChangeStatusModal(!changeStatusModal);
              }}
              loading={buttonLoading === 'approve'}
              width={96}
            />
          )}
          {(reviewDetails?.status === 0 || reviewDetails?.status === 1) && (
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Decline'
              backgroundColor='var(--color-text-error)'
              borderColor='var(--color-text-error)'
              onClick={() => {
                setRecordId('Decline');
                setChangeStatusModal(!changeStatusModal);
              }}
              loading={buttonLoading === 'decline'}
              width={90}
            />
          )}
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/activity-tracker/review${tableFilter?.review || EMPTY_STRING}`
              )
            }
            width={85}
          />
        </Grid>
      </Grid>
      <Box maxWidth={{ lg: '90%', xl: '80%' }}>
        {_map(viewList, (item, index) => (
          <Stack direction='row' spacing={2} key={index} marginBottom={2}>
            <Box minWidth={{ xs: 125, md: 200, xl: 200 }}>
              <Typography fontWeight={600}>{item?.title}</Typography>
            </Box>
            <Box>
              <Typography
                className={clsx(
                  item?.title === 'Attachment' && 'cursor-pointer word-break'
                )}
                color={
                  item?.title === 'Attachment'
                    ? 'var(--color-button-background-alt)'
                    : 'var(--color-common-text)'
                }
                onClick={() =>
                  item?.title === 'Attachment' &&
                  reviewDetails?.attachments &&
                  downloadDocument(4, reviewDetails?.attachments)
                }
                fontWeight={400}
              >
                {item?.value}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Box>
    </Box>
  );
};

export default withRole(
  ActivityView,
  modulesAccess?.activityTracker?.review?.view
);
