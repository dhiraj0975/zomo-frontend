'use client';

import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Stack from '@mui/material/Stack';
import React, { useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import Grid from '@mui/material/Grid';
import { challengeIcons } from '@common/mocks/challenges';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  BUTTON_TYPE,
  EMPTY_FIELD,
  EMPTY_STRING,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import StyledDropZone from '@/components/DropZone';
import PageContainer from '@/components/Container/pageContainer';
import { useTranslation } from '@/contexts/LangContext';
import Input from '@/components/Input';
import Button from '@/components/Button';
import useLangTranslation from '@/contexts/useLangTranslation';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  createTeams,
  deleteTeams,
  getOneScheduleChallenge,
  groupListing,
  teamsPaginate,
} from '@/redux/actions/oragnizationActions/Challenges';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import useAuth from '@/contexts/useAuth';
import { DeleteSvg } from '@/images/module';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import CustomTable from '@/components/Table';
import { setPageRoute } from '@common/helpers/defaults';
import ActionButton from '@/components/Table/actionButton';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import SelectBox from '@/components/SelectBox';
import { activateTeamsColumn } from '@/utils/tableColumns';
import { ManageGroupSVG } from '@/images/module/challenges';
import ManageMembers from './components/ManageMembers';
import ChallengesIcon from '@/components/ChallengesIcon';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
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
  const {
    addUpdateQuery,
    deleteQuery,
    getListQuery,
    getOneQuery,
    getPaginationQuery,
  } = useApiQueries();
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
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paginateLoading, setPaginateLoading] = useState(false);
  const successToast = useErrorToast('success');
  const serverErrorToast = useServerToast();
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });
  const [teamList, setTeamList] = useState<any>([]);
  const [groupList, setGroupList] = useState<any>([]);
  const [groupListLoading, setGroupListLoading] = useState(false);
  const searchParams = useSearchParams();
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);
  const [maxTeamSize, setMaxTeamSize] = useState(0);

  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteRecord, setDeleteRecord] = useState(NULL);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [addModal, setAddModal] = useState(false);
  const [teamId, setTeamId] = useState(NULL);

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
          "This field must be alphanumeric and only some special characters like #$'!_@?-"
        )
        .required('Please enter team name'),
      logo: Yup.mixed().required('Please select an icon'),
    }),
    onSubmit: (values) => {
      handleCreateTeams(values);
    },
  });

  useEffect(() => {
    if (scheduleId) {
      groupSelectionListing(scheduleId);
      getOneChallenge(scheduleId);
    }
  }, [scheduleId]);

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

  const groupSelectionListing = async (id: any) => {
    setGroupListLoading(true);
    const payload = {
      org_id: user.org_id,
      schedule_id: id,
    };
    const res = await groupListing(getListQuery, payload);
    if (res?.success === 1) {
      formik.setFieldValue('group_id', res?.data[0]);
      setGroupList(res?.data);
    } else {
      serverErrorToast(res);
    }
    setGroupListLoading(false);
  };

  const handleCreateTeams = async (values: any) => {
    setLoading(true);

    const formData = new FormData();
    formData.append('group_id', values.group_id?.id || 0);
    formData.append('schedule_id', JSON.stringify(scheduleId));
    formData.append('org_id', user.org_id);
    formData.append('tname', values.tname);
    formData.append('team_size', values.team_size);
    if (values.logo?.id) {
      formData.append('logo', values.logo?.id);
    }
    if (values.logo?.file) {
      formData.append('logo', values.logo?.file);
    }

    const res = await createTeams(addUpdateQuery, formData);
    if (res?.success === 1) {
      formik.resetForm();
      formik.setFieldValue('team_size', maxTeamSize);
      if (_size(teamList) === 0) {
        if (values?.exit === 1) {
          router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
        }
        formik.setFieldValue('exit', 0);
      }
      successToast(res?.message);
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setLoading(false);
  };

  // table
  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      `${ORG_ROUTE.ADD_TEAM}/${scheduleId}`,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  useEffect(() => {
    refreshData(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const refreshData = async (page: any, limit: any = paginate.limit) => {
    const payload = {
      org_id: user.org_id,
      schedule_id: scheduleId,
      page,
      limit,
    };
    setPaginateLoading(true);
    const res = await teamsPaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setTeamList(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setTeamList(NULL);
      serverErrorToast(res);
    }
    setPaginateLoading(false);
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    const payload = {
      id: deleteRecord?.['id'],
      schedule_id: scheduleId,
    };
    const res = await deleteTeams(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setDeleteLoading(false);
    setOpenDeleteModal(false);
  };

  const handleClose = () => {
    setOpenDeleteModal(false);
    setDeleteRecord(NULL);
  };

  return (
    <PageContainer
      moduleTitle='Challenges'
      pageTitle='Create A Teams'
      plugin='Challenge'
    >
      {/*  Create Team */}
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
            disabled
            minValue={0}
            maxValue={maxTeamSize}
            type='number'
            required
          />
        </Stack>
        <Grid container alignItems='center' spacing={2.5} marginBottom={3}>
          <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
            <Typography color={'var(--placeholder-text-color)'} mb={1}>
              {t('Select a Logo')}
            </Typography>
            <ChallengesIcon
              iconId={formik?.values?.logo?.['id']}
              onClick={(list: any) => formik.setFieldValue('logo', list)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 1, lg: 1 }}>
            <Typography variant='body2' fontWeight={600} textAlign='center'>
              {t('OR')}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 5.5, lg: 5.5 }}>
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
            loading={loading}
            formik={formik}
            effect='progress'
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save And Add Another Team'}
          />
          <Button
            type={BUTTON_TYPE.BUTTON}
            onClick={() => {
              if (_size(teamList) === 0) {
                formik.setFieldValue('exit', 1);
                formik.handleSubmit();
              } else {
                router.push(ORG_ROUTE.SCHEDULE_CHALLENGES);
              }
            }}
            minwidth={'fit-content'}
            padding={'6px 15px'}
            text={'Save And Exit'}
          />
        </Stack>
      </Stack>

      {/* Team listing */}
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content='Are you sure that you want to delete this team?'
          loading={deleteLoading}
          toggle={handleClose}
          deleteRecord={handleDelete}
        />
      )}
      {addModal && (
        <ManageMembers
          title={'Manage Members'}
          open={addModal}
          teamId={teamId}
          close={() => {
            setAddModal(false);
            setTeamId(NULL);
          }}
        />
      )}
      {_size(teamList) !== 0 && (
        <CustomTable
          col={activateTeamsColumn}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {paginateLoading ? (
            <TableRowsLoader
              columnNum={_size(activateTeamsColumn)}
              rowsNum={LIMIT}
            />
          ) : _size(teamList) === 0 ? (
            <EmptyTable colNum={_size(activateTeamsColumn)} />
          ) : (
            _map(teamList, (row) => (
              <TableRow key={row.id}>
                <TableCell>{row?.id}</TableCell>
                <TableCell>{row?.tname}</TableCell>
                <TableCell>{row?.created_date || EMPTY_FIELD}</TableCell>
                <TableCell>
                  <Stack direction={'row'}>
                    <ActionButton
                      icon={<DeleteSvg />}
                      title='Delete'
                      onClick={() => {
                        setOpenDeleteModal(true);
                        setDeleteRecord(row);
                      }}
                    />
                    <ActionButton
                      icon={<ManageGroupSVG />}
                      title='Manage Members'
                      onClick={() => {
                        setAddModal(true);
                        setTeamId(row.id);
                      }}
                    />
                  </Stack>
                </TableCell>
              </TableRow>
            ))
          )}
        </CustomTable>
      )}
    </PageContainer>
  );
};

export default WithRole(AddTeam, modulesAccess.challenges);
