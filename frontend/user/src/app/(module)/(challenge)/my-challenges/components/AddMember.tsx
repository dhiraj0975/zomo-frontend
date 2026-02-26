import Stack from '@mui/material/Stack';
import ChipStyled from '@/components/Chip';
import _map from 'lodash/map';
import * as Yup from 'yup';
import Typography from '@mui/material/Typography';
import SelectBox from '@/components/SelectBox';
import { useFormik } from 'formik';
import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@/components/Button';
import { BUTTON_TYPE, NULL, SCREEN_SOLUTION } from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { useState } from 'react';
import { getUsersList } from '@/redux/actions/oragnizationActions/users';
import useAuth from '@/contexts/useAuth';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import {
  addTeamMembers,
  teamMembersListing,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useApiQueries } from '@/api';
import UsersDetailsComponet from './UsersDetailsComponet';
import useMediaQuery from '@mui/material/useMediaQuery';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 20px;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

export const AddMember = ({ data, refreshChallenge }: any) => {
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const myTeamMemberData = data?.data?.myTeamDetails?.teamMember;
  const myTeamData = data?.data?.myTeamDetails;
  const { t } = useTranslation();
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [membersList, setMembersList] = useState<any>([]);
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const formik = useFormik({
    initialValues: {
      member: NULL,
    },
    validationSchema: Yup.object().shape({
      member: Yup.object().required('Please Select User'),
    }),
    onSubmit: (values) => {
      handleAddMembers(values.member);
    },
  });

  const handleAddMembers = async (newValue: any) => {
    setAddLoading(true);
    const payload = {
      team_id: data?.data?.myTeamDetails?.id,
      user_id: newValue.id,
      org_id: user.org_id,
      schedule_id: data?.sc?.id,
    };

    const res = await addTeamMembers(addUpdateQuery, payload);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      refreshChallenge();
      refreshData(data?.data?.myTeamDetails?.id);
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const getUsers = async () => {
    setUserLoading(true);
    const res = await getUsersList(getListQuery, {
      role_id: [ROLE.REGISTERED, ROLE.SPOUSE],
      org_id: user.org_id,
      status: 1,
    });
    if (res?.success === 1) {
      setUsers(res.data);
    } else {
      serverErrorToast(res);
    }
    setUserLoading(false);
  };

  const refreshData = async (id: number | null) => {
    const payload = {
      team_id: id,
    };
    setLoading(true);
    const res = await teamMembersListing(getListQuery, payload);
    if (res?.success === 1) {
      setMembersList(res?.data);
    } else {
      setMembersList(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };
  const teamExists = data?.data?.team_exist === 'yes';
  const hasSpaceInTeam =
    data?.data?.myTeamDetails?.teamMember?.length < data?.sc?.teamsize;
  const createdFrom = data?.sc?.team_created_from === 1;

  return (
    <StyledBox height={'100%'}>
      <Typography
        variant='body2'
        fontWeight={500}
        mb={1}
        color='var(--theme-color)'
      >
        {t('Add Members')}
      </Typography>
      <Typography variant='caption' color='var(--module-card-light-text-color)'>
        {myTeamData?.tname}: {myTeamMemberData?.length} {t('Members')}
      </Typography>
      <Stack className='overflow-y-auto' gap={2} height={270} mt={2}>
        {teamExists && hasSpaceInTeam && createdFrom && (
          <Stack
            direction={'row'}
            component={'form'}
            gap='16px'
            mb='24px'
            mt='14px'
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
              optionKey='full_name'
              mb={'0'}
              height={56}
              disableClearable
              required
            />
            <Button
              type={BUTTON_TYPE.SUBMIT}
              loading={addLoading}
              minwidth={'fit-content'}
              padding={'6px 15px'}
              height={'56px'}
              text={'Add Member'}
            />
          </Stack>
        )}

        {_map(myTeamMemberData, (item, index) => (
          <StyledBox backgroundColor='var(--card-background-color)' key={index}>
            <Stack
              direction='row'
              alignItems='center'
              justifyContent='space-between'
            >
              <UsersDetailsComponet
                image={item?.user?.profile_image}
                name={item?.user?.name}
                secondaryText={
                  <Typography
                    mt={'4px'}
                    color='var(--module-card-light-text-color)'
                  >
                    {item?.score / 100 || '00'} {t('Touchdowns')}
                  </Typography>
                }
              />
              <ChipStyled
                label='Added'
                backgroundColor='#C8E6C9'
                textColor='#4CAF50'
              />
            </Stack>
          </StyledBox>
        ))}
      </Stack>
    </StyledBox>
  );
};

export const AddMemberForm = ({
  data,
  refreshList,
  invitation,
  isBioFootball = false,
}: {
  data: any;
  refreshList: () => void;
  invitation?: boolean;
  isBioFootball?: boolean;
}) => {
  const fieldDisable = data?.challengeDetails?.challengeStatus === 3;
  const { addUpdateQuery, getListQuery } = useApiQueries();
  const { user } = useAuth();
  const [userLoading, setUserLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const isDESKTOP = useMediaQuery(SCREEN_SOLUTION.DESKTOP);
  const isLargDESKTOP = useMediaQuery(SCREEN_SOLUTION.LARGE_DESKTOP);
  const isTrackLayout =
    data?.ch?.challenge_type === 'A' &&
    data?.ch?.bio_challenge_type == 'Trek_step';

  const formik = useFormik({
    initialValues: {
      member: null,
    },
    validationSchema: Yup.object().shape({
      member: Yup.object().required('Please Select User'),
    }),
    onSubmit: (values) => {
      handleAddMembers(values.member);
    },
  });

  const handleAddMembers = async (newValue: any) => {
    setAddLoading(true);
    const payload = {
      ...(isTrackLayout === true ? { action: 'invitation' } : {}),
      team_id: data?.data?.myTeamDetails?.id,
      user_id: newValue.id,
      schedule_id: data?.sc?.id,
      challenge_id: data?.ch?.id,
    };

    const res = await addTeamMembers(addUpdateQuery, payload);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      refreshList();
    } else {
      serverErrorToast(res);
    }
    setAddLoading(false);
  };

  const getUsers = async (inputValue: string | any[]) => {
    if (inputValue.length >= 3) {
      try {
        setUserLoading(true);
        const response = await getListQuery(
          '/challenge/schedule-challenge/search-user',
          {
            schedule_id: data?.sc?.id,
            is_team: data?.sc?.team === 1 ? 'yes' : 'no',
            team_id: data?.data?.myTeamDetails?.id,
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
        serverErrorToast(error);
      }
    }
  };

  return (
    <Stack
      direction={'row'}
      component={'form'}
      gap={{ xs: 1, sm: 2, md: 2 }}
      onSubmit={formik.handleSubmit}
      height={'100%'}
    >
      <SelectBox
        list={users || []}
        loading={userLoading}
        formik={formik}
        name='member'
        label='Select User'
        inputOnChange={getUsers}
        optionKey='name'
        mb={'0'}
        height={56}
        reFetchSearchList
        disableClearable
        required
        disabled={fieldDisable}
      />
      <Button
        type={BUTTON_TYPE.SUBMIT}
        loading={addLoading}
        minwidth={'fit-content'}
        disabled={fieldDisable}
        text={
          isBioFootball
            ? 'Add Your Team Member'
            : isTrackLayout
            ? 'Send Invite'
            : 'Add Member'
        }
        formik={formik}
        effect='progress'
        height={isDESKTOP || isLargDESKTOP ? 56 : 40}
      />
    </Stack>
  );
};
