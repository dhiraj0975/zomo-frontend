'use client';

// React & Third-party libraries & Next.js
import React, { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import _map from 'lodash/map';
import _find from 'lodash/find';
import _size from 'lodash/size';
import _isEmpty from 'lodash/isEmpty';
import _includes from 'lodash/includes';
import _filter from 'lodash/filter';

// Material UI components
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

// Custom Hooks & Context
import { useTranslation } from '@/contexts/LangContext';
import useAuth from '@/contexts/useAuth';

// Constants
import {
  BUTTON_TYPE,
  BUTTON_VARIANT_TYPE,
  EMPTY_STRING,
  NULL,
} from '@common/constants/defaults';

// Redux / Store
import { dispatch, RootState, useSelector } from '@/redux/store';
import {
  fetchJoinChallengeList,
  fetchJoinChallengeTeamList,
} from '@/redux/slices/userSlices/joinChallengeSlice';

// API & Actions
import {
  getOneScheduleChallenge,
  groupListing,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useApiQueries } from '@/api';

// Utils & Helpers
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { updateLeaderboardFlag } from '../challengesHelper';

// Components
import StyledDropZone from '@/components/DropZone';
import TextFieldStyled from '@/components/Input';
import Button from '@/components/Button';
import SelectBox from '@/components/SelectBox';
import AddTeamMember from './addTeamMember/page';
import ZomoLoadingScreen from '@/components/Zomo_Loading';
import ChallengesIcon from '@/components/ChallengesIcon';
import CardStyled from '@/components/Card';

// Mocks
import { challengeIcons } from '@common/mocks/challenges';
import SelectTeamCard, {
  TeamMembersModal,
} from '@/components/Card/SelectTeamCard';
import { ChallengeLoader } from '../../ChallengeLoader';

const CreateTeam = ({
  data,
  scheduleId,
  onTeamSelect,
  confirmChallenge,
  buttonClick,
  stepFillNumber,
  setstepFillNumber,
  selectedChallenge,
  selectedCommitmentId,
  setButtonNameStatus,
}: any) => {
  const { getListQuery, getOneQuery } = useApiQueries();
  const { t } = useTranslation();
  const router = useRouter();
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');
  const serverErrorToast = useServerToast();

  const [groupList, setGroupList] = useState<any[]>([]);
  const [groupListLoading, setGroupListLoading] = useState(false);
  const [maxTeamSize, setMaxTeamSize] = useState(0);
  const [teamId, setTeamId] = useState<number | null>(NULL);
  const [isTeamCreated, setIsTeamCreated] = useState(false);
  const [selectedBox, setSelectedBox] = useState<any>(NULL);
  const [myChallengeTeamList, setMyChallengeTeamList] = useState<any[]>([]);
  const [selectedTeamDetails, setSelectedTeamDetails] = useState<any>(NULL);
  const [openModal, setopenModal] = useState(false);
  const [teamMembers, setTeamMembers] = useState<any>(null);
  const [challengeData, setChallengeData] = useState<any>(null);
  const [joinUserId, setJoinUserId] = useState<number | null>(NULL);

  const params = useSearchParams();
  const teamIdParam = params.get('teamId');
  const joinUserIdParam = params.get('joinUserId');
  const challengeIdParam = params.get('ChId');

  const {
    joinChallengeTeamListData,
    joinChallengeTeamListLoading,
    joinChallengeTeamListError,
  } = useSelector((state: RootState) => state.joinChallenge);

  const previouslyJoinedTeams = useMemo(
    () =>
      _filter(myChallengeTeamList, (team) =>
        _includes(selectedTeamDetails, team?.id)
      ),
    [myChallengeTeamList, selectedTeamDetails]
  );

  useEffect(() => {
    const teams = data?.teams || joinChallengeTeamListData?.teams || [];
    const joinedTeamId =
      data?.alredayJoinTeamId || joinChallengeTeamListData?.alredayJoinTeamId;

    setMyChallengeTeamList(teams);
    setSelectedTeamDetails(joinedTeamId);

    if (
      !data &&
      _isEmpty(joinChallengeTeamListData) &&
      !joinChallengeTeamListLoading &&
      _isEmpty(joinChallengeTeamListError)
    ) {
      !teamIdParam &&
        dispatch(
          fetchJoinChallengeTeamList(getListQuery, {
            id: challengeIdParam,
            buttonClick: 'join_team',
          })
        );
    }
  }, [data, joinChallengeTeamListData]);

  useEffect(() => {
    if (teamIdParam) {
      setTeamId(parseInt(teamIdParam));
      onTeamSelect(parseInt(teamIdParam));
      setIsTeamCreated(true);
    } else {
      setTeamId(null);
      setIsTeamCreated(false);
    }
    if (joinUserIdParam) {
      setJoinUserId(parseInt(joinUserIdParam));
    } else {
      setJoinUserId(null);
    }
  }, [teamIdParam, joinUserIdParam]);

  useEffect(() => {
    if (scheduleId) {
      !teamIdParam && groupSelectionListing(scheduleId);
      getOneChallenge(scheduleId);
    }
  }, [scheduleId]);

  const formik = useFormik({
    initialValues: {
      tname: EMPTY_STRING,
      logo: challengeIcons[0],
      team_size: 0,
      group_id: NULL,
    },
    validationSchema: Yup.object().shape({
      tname: Yup.string()
        .matches(
          /^[a-z0-9 #$'!_@?-]*$/i,
          t(
            "This field must be alphanumeric and only some special characters like #$'!_@?-"
          )
        )
        .required(t('Please enter team name')),
      logo: Yup.mixed().required(t('Please select an icon')),
    }),
    onSubmit: (values) => {
      handleCreateTeams(values);
    },
  });

  const handleBoxClick = (team: any) => {
    setSelectedBox(team);
    setButtonNameStatus('join_team');
    onTeamSelect(team?.id);
  };

  const handleNext = () => {
    if (!selectedBox) {
      errorToast('Please select a team');
      return;
    }

    onTeamSelect(selectedBox?.id);
    confirmChallenge();
    setstepFillNumber(0);
  };

  const getOneChallenge = async (id: any) => {
    try {
      setLoading(true);
      const res = await getOneScheduleChallenge(getOneQuery, {
        id,
        org_id: user?.org_id,
      });

      if (res?.success === 1) {
        setChallengeData(res?.data);
        setMaxTeamSize(res?.data?.teamsize);
        formik.setFieldValue('team_size', res?.data?.teamsize);
      } else {
        serverErrorToast(res);
      }
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const groupSelectionListing = async (id: any) => {
    try {
      setGroupListLoading(true);
      const res = await groupListing(getListQuery, {
        org_id: user.org_id,
        schedule_id: id,
      });
      if (res?.success === 1) {
        formik.setFieldValue('group_id', res?.data[0]);
        setGroupList(res?.data);
      }
    } catch (error) {
      serverErrorToast(error);
    } finally {
      setGroupListLoading(false);
    }
  };

  const handleCreateTeams = async (values: any) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('id', scheduleId);
      formData.append('buttonClick', 'create_team');
      formData.append('team_name', values?.tname);

      if (values.logo?.id) {
        formData.append('logo', values.logo?.id);
      }
      if (values.logo?.file) {
        formData.append('logo', values.logo?.file);
      }
      if (values.group_id?.id) {
        formData.append('group_id', values.group_id?.id);
      }
      if (values.group_id?.name) {
        formData.append('group_name', values.group_id?.name);
      }
      if (selectedCommitmentId) {
        formData.append('trek_level_id', selectedCommitmentId);
      }
      const response = await getListQuery(
        '/challenge/schedule-challenge/join-challenge',
        formData
      );
      if (response?.data?.success === 1) {
        formik.resetForm();
        setLoading(false);
        const newTeamId = response?.data?.data?.team_id;
        const joinUserId = response?.data?.data?.joinUserId;
        const joinedTeamName = response?.data?.data?.team_name;
        setTeamId(newTeamId);
        setJoinUserId(joinUserId);
        onTeamSelect(newTeamId);
        setIsTeamCreated(true);
        router.push(
          `/join-challenges?stepFillNumber=${stepFillNumber}&ChId=${scheduleId}&teamId=${newTeamId}&joinUserId=${joinUserId}&joinedTeamName=${joinedTeamName}`
        );
        updateLeaderboardFlag(selectedChallenge);
        // dispatch(
        //   fetchMyChallengeList(getListQuery, {
        //     user_id: user?.id,
        //     org_id: user?.org_id,
        //   })
        // );
        dispatch(
          fetchJoinChallengeList(getListQuery, {
            user_id: user?.id,
            org_id: user?.org_id,
            status: 1,
          })
        );
        // successToast(response?.data?.message);
      } else {
        setLoading(false);
        errorToast(response?.data?.message);
      }
    } catch (error) {
      setLoading(false);
      serverErrorToast(error);
    }
  };

  return (
    <Box>
      {!isTeamCreated ? (
        <>
          {joinChallengeTeamListLoading ? (
            <Box textAlign='center'>
              <Grid container spacing={{ xs: 2, sm: 2, md: 2, lg: 3 }}>
                <ChallengeLoader />
              </Grid>
            </Box>
          ) : (
            <>
              {!_isEmpty(previouslyJoinedTeams) && (
                <CardStyled
                  backgroundColor='var(--module-card-back-color)'
                  IncardTitle={'Previously Joined Team'}
                >
                  <Grid container spacing={3} mt={3}>
                    {_map(previouslyJoinedTeams, (team: any, index: number) => {
                      return (
                        <Grid
                          size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                          key={index}
                        >
                          <SelectTeamCard
                            team={team}
                            selectedBox={selectedBox}
                            onClick={() => handleBoxClick(team)}
                            openModal={() => {
                              setopenModal(true);
                              setTeamMembers(team);
                            }}
                          />
                        </Grid>
                      );
                    })}
                  </Grid>
                  <Box mt={3}>
                    <Button
                      type='button'
                      variant={BUTTON_VARIANT_TYPE.CONTAINED}
                      text='Next'
                      onClick={handleNext}
                      width={64}
                      mr={10}
                    />
                  </Box>
                </CardStyled>
              )}

              <CardStyled
                backgroundColor='var(--module-card-back-color)'
                IncardTitle={
                  !_isEmpty(previouslyJoinedTeams)
                    ? 'Create a New Team'
                    : 'Create a Team'
                }
              >
                <Stack
                  component={'form'}
                  gap={'16px'}
                  onSubmit={formik.handleSubmit}
                  mt={3}
                >
                  <Grid
                    container
                    alignItems='center'
                    spacing={2.5}
                    marginBottom={3}
                  >
                    <Grid size={{ xs: 12, sm: 12, md: 6 }}>
                      <TextFieldStyled
                        formik={formik}
                        name='tname'
                        label='Team Name'
                        required
                      />
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    alignItems='center'
                    spacing={2.5}
                    marginBottom={3}
                  >
                    <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
                      <Typography
                        color={'var(--placeholder-text-color)'}
                        mb={1}
                      >
                        {t('Select a Logo')}
                      </Typography>
                      <ChallengesIcon
                        iconId={formik?.values?.logo?.['id']}
                        onClick={(list: any) =>
                          formik.setFieldValue('logo', list)
                        }
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
                      <Typography
                        variant='body2'
                        fontWeight={600}
                        textAlign='center'
                      >
                        {t('OR')}
                      </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
                      <StyledDropZone
                        label='Upload A Logo'
                        minWidth={'100%'}
                        accept={{
                          'image/*': ['.png', '.jpg', '.jpeg'],
                        }}
                        helperText={t(
                          'Min file size: 65x65 px & JPG, JPEG, PNG (max. 2MB)'
                        )}
                        message='(Maximum file size: 2 MB)'
                        fileSize={2}
                        uploadedFile={formik.values.logo}
                        uploadFile={(file: any) =>
                          formik.setFieldValue('logo', file)
                        }
                        isDragActive={true}
                        errorMsg={
                          'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
                        }
                        errorToastMsg='Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
                      />
                    </Grid>
                  </Grid>
                  {_size(groupList) !== 0 && (
                    <SelectBox
                      list={groupList}
                      loading={groupListLoading}
                      formik={formik}
                      name={`group_id`}
                      label='Select Group'
                      optionKey='name'
                      required
                      mb={'0'}
                      height={56}
                      disableClearable
                    />
                  )}

                  <Stack
                    direction={'row'}
                    mt={'8px'}
                    gap={'14px'}
                    flexWrap={'wrap'}
                  >
                    <Button
                      type={BUTTON_TYPE.SUBMIT}
                      loading={loading}
                      minwidth={'fit-content'}
                      padding={'6px 15px'}
                      text={'Save And Add Team Members'}
                    />
                    <Button
                      className='outline-primary'
                      type={BUTTON_TYPE.BUTTON}
                      onClick={() => {
                        router.push(`/join-challenges`);
                        formik.resetForm();
                        setstepFillNumber(0);
                        dispatch(
                          fetchJoinChallengeList(getListQuery, {
                            user_id: user?.id,
                            org_id: user?.org_id,
                            status: 1,
                          })
                        );
                      }}
                      minwidth={'fit-content'}
                      padding={'6px 15px'}
                      text={'Back'}
                    />
                  </Stack>
                </Stack>
              </CardStyled>
            </>
          )}
        </>
      ) : teamId ? (
        <AddTeamMember
          scheduleId={scheduleId}
          teamId={teamId}
          joinUserId={joinUserId}
          confirmChallenge={confirmChallenge}
          setstepFillNumber={setstepFillNumber}
          maxTeamSize={maxTeamSize}
          data={data}
          isTrekLayout={
            challengeData?.challenge?.bio_challenge_type === 'Trek_step'
              ? true
              : false
          }
          challengeData={challengeData}
          challengeLoading={loading}
        />
      ) : (
        <ZomoLoadingScreen />
      )}
      <TeamMembersModal
        openModal={openModal}
        tname={teamMembers?.tname}
        selectedBoxData={selectedBox?.teammemberDetails || []}
        onClose={() => setopenModal(false)}
      />
    </Box>
  );
};

export default CreateTeam;
