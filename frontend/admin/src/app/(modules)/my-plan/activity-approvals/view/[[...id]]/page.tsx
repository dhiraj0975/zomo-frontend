'use client';

// Libraries
import { useState, useEffect, Fragment } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import _map from 'lodash/map';
import _includes from 'lodash/includes';

// Common Components
import Button from '@/components/Button';
import { StatusSectionStyled } from '@/styles/common';
import LoadingScreen from '@/components/Loader';
import ChangeStatusModal from '@/components/Modal/changeStatusModal';
import UploadedFileView from '@/components/UploadedFileView/private';

// Utils
import ROLE from '@common/constants/roles';
import { modulesAccess } from '@/utils/allowRoles';
import withRole from '@/utils/withRole';
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  EMPTY_ARRAY,
  EMPTY_FIELD,
  NULL,
} from '@common/constants/defaults';
import Meta from '@/utils/meta';
import { activityApprovalsView } from '@/utils/breadcrumbList';
import { setDateFormat } from '@common/helpers/date';
import { useServerToast, useErrorToast } from '@/utils/serverError';
import { useBreadcrumb } from '@/utils/useBreadcrumb';

// Hook
import useAuth from '@/contexts/useAuth';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import { setApprovalActivitiesListRefetch } from '@/redux/slices/myPlanSlice';

// API
import { useApiQueries } from '@/api';

const ViewActivity = () => {
  const params = useParams<{ id: string[] }>();
  const activityId = params?.id?.[0] ? parseInt(params.id[0]) : NULL;
  const userId = params?.id?.[1] ? parseInt(params.id[1]) : NULL;

  const { getOneQuery, addUpdateQuery } = useApiQueries();
  const dispatch = useDispatch();
  const { userRole }: any = useAuth();
  const { tableFilter } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const isGlobalCoach = _includes([ROLE.GLOBAL_COACH], userRole);
  useBreadcrumb('Activity Approvals', activityApprovalsView(isGlobalCoach));

  const router = useRouter();
  const serverErrorToast = useServerToast();
  const errorToast = useErrorToast('error');
  const successToast = useErrorToast('success');

  const [loading, setLoading] = useState(false);
  const [privateImageLoading, setPrivateImageLoading] = useState(false);
  const [recordId, setRecordId] = useState(EMPTY_STRING);
  const [changeStatusModal, setChangeStatusModal] = useState(false);
  const [viewList, setViewList] = useState<any>(EMPTY_ARRAY);
  const [activityDetails, setActivityDetails] = useState<object | any>(NULL);
  const [buttonLoading, setButtonLoading] = useState<boolean | string>(false);

  const setDefaultViewList = (data: any) => {
    return setViewList([
      {
        id: 1,
        title: 'User Code',
        value: data?.users?.code || EMPTY_FIELD,
      },
      {
        id: 2,
        title: 'User Name',
        value: data?.users?.username || EMPTY_FIELD,
      },
      {
        id: 3,
        title: 'Name',
        value: data?.users?.full_name || EMPTY_FIELD,
      },
      {
        id: 4,
        title: 'Plan Name',
        value: data?.mp?.name || EMPTY_FIELD,
      },
      {
        id: 5,
        title: 'Block Name',
        value: data?.mb?.name || EMPTY_FIELD,
      },
      {
        id: 6,
        title: 'Activity Name',
        value: data?.aac?.name || data?.ac?.activity_name || EMPTY_FIELD,
      },
      {
        id: 7,
        title: 'Submitted Date',
        value: setDateFormat(data?.created),
      },
      {
        id: 8,
        title: 'Status',
        value: (() => {
          const { status, mac } = data || {};

          if (status === 1) {
            return `Approved${mac?.type !== 3 ? ' - A' : EMPTY_STRING}`;
          }

          if (status === 2) {
            return 'Decline';
          }

          return 'Pending';
        })(),
      },
      {
        id: 9,
        title: data?.notes ? 'Upload Note' : 'Upload Image',
        notes: data?.notes || EMPTY_STRING,
        image: data?.image || EMPTY_STRING,
      },
    ]);
  };

  const getActivityDetails = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery(
        '/my-plan/complete-activity/get-one',
        {
          id: activityId,
          user_id: userId,
        }
      );
      if (response?.data?.success) {
        setActivityDetails(response?.data?.data);
        setDefaultViewList(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (!activityId || !userId) {
      setLoading(true);
      return errorToast('Activity id is required.');
    }
    getActivityDetails();
  }, []);

  const save = async (status: number) => {
    try {
      const response: any = await addUpdateQuery(
        '/my-plan/complete-activity/update',
        {
          id: activityDetails?.id,
          user_id: activityDetails?.user_id,
          status,
        },
        'put'
      );
      if (response?.data?.success) {
        setRecordId(EMPTY_STRING);
        successToast(
          `Activity has been ${
            status === 1 ? 'approved' : 'decline'
          } successfully.`
        );
        dispatch(setApprovalActivitiesListRefetch(true));
        return router.push(
          `/my-plan/activity-approvals${
            tableFilter?.activityApprovals || EMPTY_STRING
          }`
        );
      }
      setRecordId(EMPTY_STRING);
      setButtonLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setRecordId(EMPTY_STRING);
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
        title='activity'
      />
      <Meta title='View' description='' />
      <Grid container alignItems='center' spacing={2} marginBottom={2.5}>
        <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4 }}>
          <Typography variant='h2'>View Activity Details For</Typography>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 12, md: 8, lg: 8 }}
          gap={1.3}
          sx={StatusSectionStyled}
        >
          {activityDetails?.status === 0 && (
            <Fragment>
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
            </Fragment>
          )}
          <Button
            variant={BUTTON_VARIANT_TYPE.CONTAINED}
            text='Cancel'
            backgroundColor='var(--color-button-background-secondary)'
            textColor='var(--color-button-text-secondary)'
            borderColor='var(--color-button-background-secondary)'
            onClick={() =>
              router.push(
                `/my-plan/activity-approvals${
                  tableFilter?.activityApprovals || EMPTY_STRING
                }`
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
              {item?.id === 9 ? (
                <Fragment>
                  {item?.notes ? (
                    <Typography
                      color='var(--color-common-text)'
                      fontWeight={400}
                    >
                      {item?.notes}
                    </Typography>
                  ) : (
                    <Box>
                      <UploadedFileView
                        url={item?.image}
                        alt={activityDetails?.mp?.name}
                        loading={privateImageLoading}
                        setLoading={setPrivateImageLoading}
                        type={7}
                      />
                    </Box>
                  )}
                </Fragment>
              ) : (
                <Typography color='var(--color-common-text)' fontWeight={400}>
                  {item?.value}
                </Typography>
              )}
            </Box>
          </Stack>
        ))}
      </Box>
    </Box>
  );
};

export default withRole(
  ViewActivity,
  modulesAccess?.myPlan?.activityApprovals?.view
);
