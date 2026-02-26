'use client';

import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import { challengeIcons } from '@common/mocks/challenges';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { BUTTON_TYPE, EMPTY_STRING, NULL } from '@common/constants/defaults';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import StyledDropZone from '@/components/DropZone';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter } from 'next/navigation';
import {
  createTeams,
  getOneScheduleChallenge,
  getOneTeams,
  groupListing,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import SelectBox from '@/components/SelectBox';
import _find from 'lodash/find';
import ChallengesIcon from '@/components/ChallengesIcon';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import IconButtonStyled from '@/components/IconButton';
import { BackSvg } from '@/images/module';
import { modulesAccess } from '@/utils/allowRoles';

const IconBox = styled(Stack)`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 1px solid var(--box-input-border-color);

  & svg {
    width: 25px;
    height: 25px;
    fill: var(--box-input-border-color);
  }

  &:hover {
    background-color: var(--primary-button-back-opacity);
    border-color: var(--primary-button-back-opacity);

    & svg {
      fill: var(--primary-button-background-color);
    }
  }

  &&.active-stock-icon {
    background-color: var(--primary-button-background-color);
    border-color: var(--primary-button-background-color);

    & svg {
      fill: var(--white-color);
    }
  }
`;

const AddTeam = () => {
  const { addUpdateQuery, getListQuery, getOneQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const { t } = useTranslation();
  const { id } = useParams<any>();
  const { user } = useAuth();
  const scheduleId = _size(id) > 0 ? parseInt(id[0]) : NULL;
  const editId = _size(id) > 1 ? parseInt(id[1]) : NULL;

  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [groupList, setGroupList] = useState<any>([]);
  const [groupListLoading, setGroupListLoading] = useState(false);
  const [maxTeamSize, setMaxTeamSize] = useState(0);

  const formik = useFormik({
    initialValues: {
      tname: EMPTY_STRING,
      logo: challengeIcons[0],
      team_size: NULL,
      group_id: NULL,
    },
    validationSchema: Yup.object().shape({
      tname: Yup.string()
        .matches(
          /^[a-z0-9 #$'!_@?-]*$/i,
          "This field must be alphanumeric and only some special characters like #$'!_@?-"
        )
        .required('Please enter team name'),
      logo: Yup.mixed().required('Please select an icon'),
      team_size: Yup.number().required('Please enter team size'),
    }),
    onSubmit: (values) => {
      handleCreateTeams(values);
    },
  });

  const setDefaultData = async (id: any, groupList: any) => {
    const payload = {
      id: id,
      schedule_id: scheduleId,
      org_id: user?.org_id,
    };
    setLoading(true);
    const res = await getOneTeams(getOneQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('tname', res?.data?.tname);
      formik.setFieldValue('team_size', res?.data?.team_size);
      if (_size(groupList) > 0) {
        formik.setFieldValue(
          'group_id',
          _find(groupList, { id: res?.data?.group_id }) || groupList[0]
        );
      }
      if (parseInt(res?.data?.logo)) {
        formik.setFieldValue(
          'logo',
          _find(challengeIcons, { id: parseInt(res?.data?.logo) }) ||
            challengeIcons[0]
        );
      } else {
        formik.setFieldValue('logo', { file: NULL, fileView: res?.data?.logo });
      }
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (scheduleId) {
      groupSelectionListing(scheduleId, editId);
      getOneChallenge(scheduleId);
    }
  }, [scheduleId, editId]);

  const getOneChallenge = async (id: any) => {
    setLoading(true);
    const res = await getOneScheduleChallenge(getOneQuery, {
      id,
      org_id: user?.org_id,
    });
    if (res?.success === 1) {
      setMaxTeamSize(res?.data?.teamsize);
      formik.setFieldValue('team_size', res?.data?.teamsize);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const groupSelectionListing = async (id: any, editId: any) => {
    setGroupListLoading(true);
    const payload = {
      org_id: user.org_id,
      schedule_id: id,
    };
    const res = await groupListing(getListQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('group_id', res?.data[0]);
      setGroupList(res?.data);
      if (editId) {
        setDefaultData(editId, res?.data);
      }
    } else {
      serverErrorToast(res);
    }
    setGroupListLoading(false);
  };

  const handleCreateTeams = async (values: any) => {
    setLoading(true);
    const formData = new FormData();
    if (editId) {
      formData.append('id', JSON.stringify(editId));
    }
    formData.append('group_id', values.group_id?.id || 0);
    formData.append('schedule_id', JSON.stringify(scheduleId));
    formData.append('org_id', user.org_id);
    formData.append('tname', values.tname);
    if (values.logo?.id) {
      formData.append('logo', values.logo?.id);
    }
    if (values.logo?.file) {
      formData.append('logo', values.logo?.file);
    }
    formData.append('team_size', values.team_size);

    const res = await createTeams(addUpdateQuery, formData, editId);
    if (res?.success === 1) {
      formik.resetForm();
      successToast(res?.message);
      router.push(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Create A Teams'
      plugin='Challenge'
      startIcon={
        <IconButtonStyled
          onClick={() => {
            // router.push(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
            router.back();
          }}
          sx={{ mr: 1 }}
        >
          <BackSvg fillColor='var(--icon-opacity)' />
        </IconButtonStyled>
      }
    >
      {/*  Create Group */}
      <Stack component={'form'} gap={'16px'} onSubmit={formik.handleSubmit}>
        <Stack
          direction={{ sm: 'column', md: 'row' }}
          gap={{ xs: '16px', md: '24px' }}
        >
          <Input formik={formik} name='tname' label='Team Name' required />
          <Input
            formik={formik}
            name='team_size'
            label='Team Size'
            disabled={editId ? true : false}
            minValue={0}
            maxValue={maxTeamSize && maxTeamSize}
            type='number'
            required
          />
        </Stack>
        <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
          <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5 }}>
            <Typography color={'var(--placeholder-text-color)'} mb={1}>
              {t('Select a Logo')}
            </Typography>
            <ChallengesIcon
              iconId={formik?.values?.logo?.['id']}
              onClick={(list: any) => formik.setFieldValue('logo', list)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 2, lg: 2 }}>
            <Typography variant='body2' fontWeight={600} textAlign='center'>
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
              message='(Maximum file size: 2 MB)'
              fileSize={2}
              uploadedFile={formik.values.logo}
              uploadFile={(file: any) => formik.setFieldValue('logo', file)}
              isDragActive={true}
              fileTypeError={
                'Your selected file type is not valid, Please select a .jpeg, .jpg, .png file type.'
              }
              errorToastMsg={
                'Please try to upload a file smaller than 2 MB and in the following file formats: .jpg, .jpeg, .png. The selected file is rejected'
              }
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
            disableClearable
          />
        )}

        <Stack direction={'row'} mt={'8px'} gap={'14px'} flexWrap={'wrap'}>
          <Button
            type={BUTTON_TYPE.SUBMIT}
            loading={loading || groupListLoading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save'}
          />
          <Button
            className='outline-primary'
            text='Cancel'
            onClick={() => {
              router.push(`${ORG_ROUTE.MANAGE_TEAMS}/${scheduleId}`);
            }}
          />
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default WithRole(AddTeam, modulesAccess.challenges);
