'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useEffect, useState } from 'react';
import { AddMemberForm } from '../../../components/AddMember';
import styled from '@emotion/styled';
import UsersDetailsComponet from '../../../components/UsersDetailsComponet';
import ChipStyled from '@/components/Chip';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useApiQueries } from '@/api';
import { teamMembersListing } from '@/redux/actions/oragnizationActions/Challenges';
import { useTranslation } from '@/contexts/LangContext';

const StyledBox: any = styled(Box, {
  shouldForwardProp: (prop) => !['backgroundColor'].includes(prop),
})`
  padding: 1.25rem;
  border-radius: 12px;
  background-color: ${({ backgroundColor }: any) =>
    backgroundColor || 'var(--module-card-back-color)'};
`;

const AddInviteMemberPopup = ({
  data,
  refreshList,
  isTrackLayout = false,
}: any) => {
  const { t } = useTranslation();
  const { getListQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [memberRemoveLoading, setMemberRemoveLoading] = useState();
  const [membersList, setMembersList] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const errorToast = useErrorToast('error');

  const handleTeamInvitationRemove = async (teamData: any) => {
    setMemberRemoveLoading((prev: any) => ({
      ...prev,
      [teamData?.id]: true,
    }));

    const payload = {
      invite_id: teamData?.id,
      team_id: teamData?.team_id,
    };
    try {
      const response = await getListQuery(
        'challenge/schedule-challenge/remove-invite',
        payload
      );
      if (response?.data?.success === 1) {
        setMemberRemoveLoading((prev: any) => ({
          ...prev,
          [teamData?.id]: false,
        }));
        successToast(response?.data?.message);
        refreshList();
      } else {
        setMemberRemoveLoading((prev: any) => ({
          ...prev,
          [teamData?.id]: false,
        }));
        errorToast(response?.data?.message);
      }
    } catch (error) {
      setMemberRemoveLoading((prev: any) => ({
        ...prev,
        [teamData?.id]: false,
      }));
      serverErrorToast(error);
    }
  };

  const getTeamData = async (id: number | null) => {
    try {
      setLoading(true);
      const res = await teamMembersListing(getListQuery, { team_id: id });

      if (res?.success === 1) {
        setMembersList(res?.data);
        setLoading(false);
      } else {
        setMembersList([]);
        setLoading(false);
      }
    } catch (error) {
      setMembersList(null);
      serverErrorToast(error);
      setLoading(false);
    }
  };

  // if data?.data?.myTeamDetails?.teamMember is not available, fetch team data
  const setTeamData = () => {
    if (!data?.data?.myTeamDetails?.teamMember) {
      getTeamData(data?.data?.myTeamDetails?.id);
    } else {
      setMembersList(data?.data?.myTeamDetails?.teamMember || []);
    }
  };
  useEffect(() => {
    setTeamData();
  }, [data?.data?.myTeamDetails?.teamMember]);

  return (
    <Box minHeight={'400px'}>
      <AddMemberForm
        data={data}
        refreshList={() => {
          refreshList();
          setTeamData();
        }}
        invitation
      />
      <Typography variant='h6' fontWeight={400} mt={2}>
        {isTrackLayout ? t('Invited') : t('Added')} {t('Members')}{' '}
        <Typography
          variant='h6'
          fontWeight={500}
          component={'span'}
          color='var(--theme-color)'
        >
          (
          {isTrackLayout
            ? data?.data?.Invitedusers?.length
            : membersList?.length}
          )
        </Typography>
      </Typography>
      <Box maxHeight={'340px'} overflow={'auto'}>
        <Grid container mt={2} spacing={{ xs: 2, md: 3 }}>
          {_isEmpty(data?.data?.Invitedusers) && _isEmpty(membersList)
            ? `${t('No members')} ${
                isTrackLayout ? t('invited') : t('added')
              } ${t('yet')} `
            : _map(
                isTrackLayout ? data?.data?.Invitedusers : membersList,
                (member, index) => {
                  return (
                    <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
                      <StyledBox
                        key={
                          isTrackLayout
                            ? member?.user?.id
                            : member?.userdetail?.id || index
                        }
                        backgroundColor={'var(--primary-button-back-opacity)'}
                      >
                        <Stack
                          direction='row'
                          alignItems='center'
                          justifyContent='space-between'
                        >
                          <UsersDetailsComponet
                            image={
                              isTrackLayout
                                ? member?.profile_image
                                : member?.userdetail?.profile_image ||
                                  member?.users?.profile_image
                            }
                            name={
                              isTrackLayout
                                ? member?.name
                                : member?.userdetail?.name ||
                                  member?.users?.full_name
                            }
                          />

                          <Box
                            onClick={() => {
                              isTrackLayout
                                ? handleTeamInvitationRemove(member)
                                : '';
                            }}
                            sx={{ cursor: 'pointer' }}
                          >
                            {isTrackLayout ? (
                              <ChipStyled
                                label='Remove'
                                backgroundColor='#C8E6C9'
                                textColor='#4CAF50'
                                loading={
                                  memberRemoveLoading?.[
                                    isTrackLayout
                                      ? member?.id
                                      : member?.userdetail?.id
                                  ] || false
                                }
                              />
                            ) : (
                              <Box sx={{ cursor: 'pointer' }}>
                                <ChipStyled
                                  label='Added'
                                  backgroundColor='#C8E6C9'
                                  textColor='#4CAF50'
                                />
                              </Box>
                            )}
                          </Box>
                        </Stack>
                      </StyledBox>
                    </Grid>
                  );
                }
              )}
        </Grid>
      </Box>
    </Box>
  );
};

export default AddInviteMemberPopup;
