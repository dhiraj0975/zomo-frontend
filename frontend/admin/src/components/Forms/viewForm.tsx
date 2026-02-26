// Libraries
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import clsx from 'clsx';

// Common Components
import Button from '@/components/Button';
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import ApproveDeclineModal from '@/components/Forms/approveDeclineModal';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  APPROVAL_TYPE,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { getFileNameFromUrl } from '@common/helpers/defaults';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { downloadDocument } from '@common/helpers/document';

// API
import { useApiQueries } from '@/api';

const ViewSubmittedForm = ({ onBack }: { onBack: () => void }) => {
  const params = useParams<{
    userId: string;
  }>();
  const userId = params?.userId ? parseInt(params?.userId) : NULL;

  const { getOneQuery } = useApiQueries();

  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');

  const [loading, setLoading] = useState(false);
  const [recordId, setRecordId] = useState<object | null | any>(NULL);
  const [approveDeclineModal, setApproveDeclineModal] = useState(false);
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [reviewDetails, setReviewDetails] = useState<object | any>(NULL);

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'Title',
        value: data?.createForm?.title || EMPTY_FIELD,
      },
      {
        id: 2,
        title: 'Activity',
        value: data?.activity?.activity_name || EMPTY_FIELD,
      },
      {
        id: 3,
        title: 'Completion Date',
        value: setDateFormat(data?.activity_date),
      },
      {
        id: 4,
        title: 'Submitted Date',
        value: setDateFormat(data?.added_date),
      },
      {
        id: 5,
        title: 'Attachment',
        value: data?.attachments
          ? getFileNameFromUrl(data?.attachments)
          : EMPTY_FIELD,
      },
      {
        id: 6,
        title: 'Notes',
        value: data?.notes || EMPTY_FIELD,
      },
      {
        id: 7,
        title: 'Approval',
        value:
          data?.approval_type === 1 ? APPROVAL_TYPE.AUTO : APPROVAL_TYPE.MANUAL,
      },
      {
        id: 8,
        title: 'Status',
        value:
          data?.status === 1
            ? 'Auto Approved'
            : data?.status === 2
            ? 'Decline'
            : 'Pending',
      },
    ]);
  };

  const getReviewDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/activitytracker/submit-forms/get-one',
        {
          id: userId,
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
    if (!userId) {
      setLoading(true);
      return errorToast('User id is required.');
    }
    getReviewDetails();
  }, []);

  const setChangeStatus = (status: number) => {
    setRecordId({
      id: reviewDetails?.id,
      formId: reviewDetails?.form_id,
      activityId: reviewDetails?.activity_id,
      formName: reviewDetails?.createForm?.title,
      userName: reviewDetails?.user?.full_name,
      submittedDate: reviewDetails?.added_date,
      status,
    });
    setApproveDeclineModal(!approveDeclineModal);
  };

  if (loading) return <LoadingScreen />;

  return (
    <Box>
      <ApproveDeclineModal
        openModal={approveDeclineModal}
        toggle={() => setApproveDeclineModal(!approveDeclineModal)}
        recordId={recordId}
        setRecordId={setRecordId}
        refresh={onBack}
      />
      <Meta title='View' description='' />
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
              onClick={() => setChangeStatus(1)}
              width={96}
            />
          )}
          {(reviewDetails?.status === 0 || reviewDetails?.status === 1) && (
            <Button
              variant={BUTTON_VARIANT_TYPE.CONTAINED}
              text='Decline'
              backgroundColor='var(--color-text-error)'
              borderColor='var(--color-text-error)'
              onClick={() => setChangeStatus(2)}
              width={90}
            />
          )}
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={onBack}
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
                  downloadDocument(2, reviewDetails?.attachments)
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

export default ViewSubmittedForm;
