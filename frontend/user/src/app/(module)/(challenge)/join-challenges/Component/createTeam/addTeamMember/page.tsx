'use client';

import { Fragment, useState, useEffect } from 'react';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useRouter, useSearchParams } from 'next/navigation';

// Material-UI Components
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// Common Components
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';

// Utils
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  NULL,
} from '@common/constants/defaults';
import { useErrorToast, useServerToast } from '@/utils/serverError';

// Contexts
import useAuth from '@/contexts/useAuth';
import { useTranslation } from '@/contexts/LangContext';

// api
import { useApiQueries } from '@/api';

// components
import CardStyled from '@/components/Card';

//styles
import FallbackImage from '@/components/FallBackImage/FallBackImg';
import ChipStyled from '@/components/Chip';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import GlobalModel from '@/components/Modal/GlobalModel';
import CompanyWideRankingpopup from '@/app/(module)/(challenge)/my-challenges/components/CompanyWideRankingpopup';
import { shouldShowLeaderboard } from '../../challengesHelper';
import SortableCard, { SortableItem } from '@/components/Sortable';

const MemberLoading = () => {
  const style = {
    Skeleton1: {
      width: '50%',
      height: 30,
      marginBottom: 3,
    },
    Skeleton2: {
      width: 285,
      height: 213,
      borderRadius: '8px',
    },
  };
  return (
    <CardStyled IncardTitle={''} boxShadow='0px 4px 4px 0px #00000014'>
      <Skeleton variant='rounded' sx={style.Skeleton1} />
      <Skeleton variant='rounded' sx={style.Skeleton2} />
      <Stack direction={'row'} mt={'24px'} gap={'14px'} flexWrap={'wrap'}>
        <Skeleton variant='rounded' width={100} height={42} />
        <Skeleton variant='rounded' width={100} height={42} />
      </Stack>
    </CardStyled>
  );
};

const ChallengeLoading = () => {
  return (
    <Fragment>
      <CardStyled IncardTitle={''} boxShadow='0px 4px 4px 0px #00000014'>
        <Skeleton variant='rounded' width={'50%'} height={30} />
        <Stack direction={'row'} mt={'24px'} gap={'14px'} mb={3}>
          <Skeleton variant='rounded' width={'80%'} height={56} />
          <Skeleton variant='rounded' width={'20%'} height={56} />
        </Stack>
        <Skeleton variant='rounded' width={'50%'} height={30} />
      </CardStyled>
      <MemberLoading />
    </Fragment>
  );
};

const AddTeamMember = ({
  teamId,
  joinUserId,
  scheduleId,
  confirmChallenge,
  setstepFillNumber,
  isTrekLayout,
  challengeData,
  maxTeamSize,
  challengeLoading,
}: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [membersList, setMembersList] = useState<any>([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const [invitedUsersList, setInvitedUsersList] = useState<any>([]);
  const isLeaderBoardAskData = localStorage.getItem('is_leaderboard_Data');
  const parsedisLeaderBoardAskData = isLeaderBoardAskData
    ? JSON.parse(isLeaderBoardAskData)
    : {};
  const [leaderBoardAskPopup, setLeaderBoardAskPopup] = useState(false);
  const [askLeaderBoardData, setAskLeaderBoardData] = useState<any>({});
  const params = useSearchParams();
  const joinedTeamName = params.get('joinedTeamName');
  const [orderedMembers, setOrderedMembers] = useState(membersList || []);
  const [isDragEnabled, setIsDragEnabled] = useState(false);

  const refreshData = async (id: number | null, refetch?: boolean) => {
    try {
      if (refetch) {
        setAddLoading(true);
      } else {
        setLoading(true);
      }
      const payload = {
        team_id: id,
      };
      const res = await getListQuery(
        'challenge/team-members/team-members',
        payload
      );
      if (res?.data.success === 1) {
        setAddLoading(false);
        setLoading(false);
        setMembersList(res?.data);
      } else {
        setAddLoading(false);
        setLoading(false);
        setMembersList(NULL);
        errorToast(res?.data?.message);
      }
    } catch (error) {
      setAddLoading(false);
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (challengeData) {
      if (teamId) {
        !isTrekLayout ? refreshData(teamId) : fetchInvitedUsers();
      }
    }
  }, [challengeData]);

  const formik = useFormik({
    initialValues: {
      member: NULL,
    },
    validationSchema: Yup.object().shape({
      member: Yup.object().required('Please Select User'),
    }),
    onSubmit: (values) => {
      handleAddMembers(values?.member);
    },
  });

  const fetchInvitedUsers = async (refetch?: boolean) => {
    if (refetch) {
      setAddLoading(true);
    } else {
      setLoading(true);
    }
    try {
      const response = await getListQuery(
        'challenge/invite-user/get-user-list',
        {
          team_id: teamId,
          schedule_id: scheduleId,
        }
      );
      if (response?.data?.success === 1) {
        setAddLoading(false);
        setLoading(false);
        setInvitedUsersList(response?.data?.data);
      } else {
        setAddLoading(false);
        setLoading(false);
        errorToast(response?.data?.message);
      }
    } catch (error) {
      setAddLoading(false);
      setLoading(false);
      return serverErrorToast(error);
    } finally {
      setAddLoading(false);
      setLoading(false);
    }
  };

  const handleAddMembers = async (newValue: any) => {
    try {
      setAddLoading(true);
      const payload = {
        ...(isTrekLayout === true ? { action: 'invitation' } : {}),
        team_id: teamId,
        user_id: newValue?.id,
        org_id: user?.org_id,
        schedule_id: scheduleId,
        challenge_id: challengeData?.id,
      };

      const res = await addUpdateQuery(
        'challenge/schedule-challenge/add-team-member',
        payload
      );
      if (res.data.success === 1) {
        formik.resetForm();
        successToast(res?.data?.message);
        if (!isTrekLayout) {
          refreshData(teamId, true);
        } else {
          fetchInvitedUsers(true);
        }
        setAddLoading(false);
      } else {
        setAddLoading(false);
        errorToast(res?.data?.message);
      }
    } catch (error) {
      setAddLoading(false);
      return serverErrorToast(error);
    }
  };

  const getUsers = async (inputValue: string | any[]) => {
    if (inputValue.length >= 3) {
      try {
        setUserLoading(true);
        const response = await getListQuery(
          '/challenge/schedule-challenge/search-user',
          {
            schedule_id: scheduleId,
            is_team: 'yes',
            team_id: teamId,
            search: inputValue,
          }
        );

        if (response?.data?.success === 1) {
          setUserLoading(false);
          setUsers(
            Array.isArray(response?.data?.data) ? response?.data?.data : []
          );
        } else {
          setUsers([]);
        }
      } catch (error) {
        setUserLoading(false);
        return serverErrorToast(error);
      }
    }
  };

  const handleTeamInvitationRemove = async (teamData: any) => {
    const payload = {
      invite_id: teamData?.id,
      team_id: teamData?.team_id,
    };
    try {
      setAddLoading(true);
      const response = await getListQuery(
        'challenge/schedule-challenge/remove-invite',
        payload
      );
      if (response?.data?.success === 1) {
        successToast(response?.data?.message);
        setAddLoading(false);
        fetchInvitedUsers();
      } else {
        errorToast(response?.data?.message);
        setAddLoading(false);
      }
    } catch (error) {
      serverErrorToast(error);
      setAddLoading(false);
    }
  };

  useEffect(() => {
    setOrderedMembers(
      isTrekLayout ? invitedUsersList : membersList?.data || []
    );
  }, [membersList, invitedUsersList, isTrekLayout]);

  const handleMemberReordering = async () => {
    setIsDragEnabled(!isDragEnabled); // Toggle drag-and-drop mode

    if (isDragEnabled) {
      const reorderIds = _map(orderedMembers, (item) => item?.id);
      const joindOrderedIds = reorderIds.join(',');
      const orderPayload = {
        schedule_id: scheduleId,
        team_id: teamId,
        user_id: user?.id,
        org_id: user?.org_id,
        action: 'user',
        reorder_ids: joindOrderedIds,
      };
      try {
        const orderResponse = await addUpdateQuery(
          '/challenge/schedule-challenge/reorder-team-member',
          {
            ...orderPayload,
          }
        );
        if (orderResponse?.data?.success === 1) {
          setLoading(false);
          successToast(orderResponse?.data?.message);
          // refreshChallenge();
        } else {
          setLoading(false);
          errorToast(orderResponse?.data?.message);
        }
      } catch (error) {
        setLoading(false);
        errorToast(error);
        serverErrorToast(error);
      }
    }
  };

  return (
    <Fragment>
      <GlobalModel
        openModal={leaderBoardAskPopup}
        toggle={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
        title={askLeaderBoardData?.challengeDetails?.customname}
      >
        <CompanyWideRankingpopup
          data={askLeaderBoardData}
          close={() => setLeaderBoardAskPopup(!leaderBoardAskPopup)}
          refreshList={() => {}}
          mainData={challengeData}
          joinUserId={joinUserId}
        />
      </GlobalModel>
      {challengeLoading || loading ? (
        <ChallengeLoading />
      ) : (
        <Fragment>
          <CardStyled
            IncardTitle={isTrekLayout ? 'Invite Member' : 'Add Team Members'}
            boxShadow='0px 4px 4px 0px #00000014'
          >
            <Stack
              direction={'row'}
              component={'form'}
              gap={'16px'}
              mt={'14px'}
              onSubmit={formik.handleSubmit}
            >
              <SelectBox
                list={users}
                loading={userLoading}
                formik={formik}
                name={`member`}
                value={formik?.values?.member}
                label='Select User'
                inputOnChange={getUsers}
                optionKey='name'
                mb={'0'}
                height={56}
                reFetchSearchList
                disableClearable
                required
              />
              <Button
                type={BUTTON_TYPE.SUBMIT}
                loading={addLoading}
                minwidth={'fit-content'}
                padding={'6px 15px'}
                height={56}
                formik={formik}
                effect='progress'
                text={isTrekLayout ? t('Invite Member') : t('Add Member')}
              />
            </Stack>
            {!isTrekLayout && (
              <Typography fontSize={'0.875rem'} mt={1}>
                {`${t('Maximum Team Members')} : ${maxTeamSize}`}
              </Typography>
            )}
          </CardStyled>
          {addLoading ? (
            <MemberLoading />
          ) : (
            <CardStyled
              IncardTitle={`${joinedTeamName || 'Team Members'} ${
                _size(isTrekLayout ? invitedUsersList : membersList?.data) >= 1
                  ? `(${_size(
                      isTrekLayout ? invitedUsersList : membersList?.data
                    )} ${
                      _size(
                        isTrekLayout ? invitedUsersList : membersList?.data
                      ) === 1
                        ? isTrekLayout
                          ? t('Invite Member')
                          : t('Member')
                        : isTrekLayout
                        ? t('Invite Members')
                        : t('Members')
                    })`
                  : `(0 ${isTrekLayout ? t('Invite Member') : t('Member')})`
              }`}
              filterHere={
                challengeData?.challenge?.bio_challenge_type ===
                  'Relay_race' && (
                  <Button
                    type={BUTTON_TYPE.BUTTON}
                    loading={loading}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text={
                      isDragEnabled
                        ? 'Finish Reordering'
                        : 'Reorder Participants'
                    }
                    width={119}
                    height={52}
                    onClick={() => {
                      handleMemberReordering();
                      // setIsDragEnabled(!isDragEnabled);
                    }}
                  />
                )
              }
              boxShadow={'0px 4px 4px 0px #00000014'}
            >
              <SortableCard
                setReordering={(result: any) => {
                  setOrderedMembers(result);
                }}
                list={orderedMembers}
                sortingType={'grid'}
                draggable={isDragEnabled}
                bodyChildren={
                  <Fragment>
                    <Grid
                      container
                      spacing={2}
                      mt={3}
                      columns={{ xs: 4, sm: 6, md: 12 }}
                      sx={
                        isDragEnabled
                          ? {
                              flexWrap: 'wrap',
                              border:
                                '2px dashed var(--primary-button-background-color)',
                              borderRadius: '12px',
                              padding: 3,
                              backgroundColor: 'var(--card-background-color)',
                            }
                          : { flexWrap: 'wrap' }
                      }
                    >
                      {_map(orderedMembers, (item, index) => {
                        const menberPosition = index + 1;
                        return (
                          <SortableItem row={item} key={index}>
                            {({
                              listeners,
                              setNodeRef,
                              attributes,
                              style,
                            }: any) => (
                              <Grid
                                ref={setNodeRef}
                                {...attributes}
                                {...listeners}
                                size={{ xs: 2.4 }}
                                key={index}
                                sx={isDragEnabled && style}
                              >
                                <CardStyled
                                  testAlign='center'
                                  p='24px'
                                  boxShadow='none'
                                  mb='0px'
                                  backgroundColor='var(--theme-opacity-4)'
                                >
                                  <FallbackImage
                                    src={
                                      isTrekLayout
                                        ? item?.profile_image || ''
                                        : item?.users?.profile_image || ''
                                    }
                                    fallbackSrc={
                                      '/images/logo/company/avatar_0001.png'
                                    }
                                    alt='progress'
                                    width={77}
                                    height={77}
                                    fallbackSrcSize={{
                                      width: 77,
                                      height: 77,
                                    }}
                                    className='image-border-radius-50'
                                  />
                                  <Typography
                                    fontWeight={500}
                                    mt={2}
                                    textAlign='center'
                                  >
                                    {isTrekLayout
                                      ? item?.name
                                      : item?.users?.first_name}{' '}
                                    {item?.users?.last_name}
                                  </Typography>
                                  <Box
                                    onClick={() => {
                                      (
                                        isTrekLayout
                                          ? item?.inviter_id === user?.id
                                          : item?.invitechallengeUsers
                                              ?.inviter_id === user?.id
                                      )
                                        ? handleTeamInvitationRemove(item)
                                        : '';
                                    }}
                                    className='cursor-pointer'
                                  >
                                    {challengeData?.challenge
                                      ?.bio_challenge_type === 'Relay_race' ? (
                                      <Fragment>
                                        <Typography
                                          fontSize={'0.875rem'}
                                          fontWeight={500}
                                          mt={1}
                                          mb={1}
                                        >
                                          {item?.timeRemaining || '00:00:00'}
                                        </Typography>
                                        <ChipStyled
                                          label={`${menberPosition}${
                                            menberPosition === 1
                                              ? 'st'
                                              : menberPosition === 2
                                              ? 'nd'
                                              : menberPosition === 3
                                              ? 'rd'
                                              : 'th'
                                          } ${
                                            item?.baton_status === 3
                                              ? 'Racer met the Goal'
                                              : 'Racer'
                                          }`}
                                          fontSize={12}
                                          height='100%'
                                          pt={4}
                                          pb={4}
                                          status={'pending'}
                                        />
                                      </Fragment>
                                    ) : (
                                      <ChipStyled
                                        label={
                                          (
                                            isTrekLayout
                                              ? item?.inviter_id === user?.id
                                              : item?.invitechallengeUsers
                                                  ?.inviter_id === user?.id
                                          )
                                            ? 'Remove'
                                            : 'Pending'
                                        }
                                        className={
                                          (
                                            isTrekLayout
                                              ? item?.inviter_id === user?.id
                                              : item?.invitechallengeUsers
                                                  ?.inviter_id === user?.id
                                          )
                                            ? 'not-approved'
                                            : 'pending'
                                        }
                                        mt={16}
                                      />
                                    )}
                                  </Box>
                                </CardStyled>
                              </Grid>
                            )}
                          </SortableItem>
                        );
                      })}
                    </Grid>
                  </Fragment>
                }
              />
              <Stack
                direction={'row'}
                mt={'24px'}
                gap={'14px'}
                flexWrap={'wrap'}
              >
                <Button
                  type={BUTTON_TYPE.SUBMIT}
                  minwidth={'fit-content'}
                  padding={'6px 15px'}
                  text={'Finish'}
                  onClick={() => {
                    if (
                      shouldShowLeaderboard(
                        challengeData?.id,
                        challengeData,
                        parsedisLeaderBoardAskData
                      )
                    ) {
                      setLeaderBoardAskPopup(true);
                      setAskLeaderBoardData({
                        challengeDetails: challengeData,
                      });
                      return;
                    } else {
                      router.push(
                        `/my-challenges/${challengeData?.id}/?${challengeData?.challenge?.bio_challenge_type}`
                      );
                    }
                  }}
                />
                <Button
                  className='outline-primary'
                  type={BUTTON_TYPE.BUTTON}
                  onClick={() => {
                    router.push(`/join-challenges`);
                    setstepFillNumber(0);
                    formik.resetForm();
                  }}
                  minwidth={'fit-content'}
                  padding={'6px 15px'}
                  text={'Back'}
                />
              </Stack>
            </CardStyled>
          )}
        </Fragment>
      )}
    </Fragment>
  );
};

export default AddTeamMember;
