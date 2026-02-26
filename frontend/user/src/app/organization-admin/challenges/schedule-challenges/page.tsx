'use client';

import PageContainer from '@/components/Container/pageContainer';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import useAuth from '@/contexts/useAuth';
import useLangTranslation from '@/contexts/useLangTranslation';
import {
  copyScheduleChallenge,
  deleteScheduleChallenge,
  scheduleChallengePaginate,
  addUpdateScheduleChallenge,
} from '@/redux/actions/oragnizationActions/Challenges';
import { setPageRoute } from '@common/helpers/defaults';
import {
  EMPTY_ARRAY,
  EMPTY_FIELD,
  LIMIT,
  NULL,
} from '@common/constants/defaults';
import ROLE from '@common/constants/roles';
import { ORG_ROUTE } from '@/utils/routeConstant';
import { useErrorToast, useServerToast } from '@/utils/serverError';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { Fragment, useEffect, useState } from 'react';
import _map from 'lodash/map';
import _size from 'lodash/size';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import CustomizedSwitch from '@/components/Switch/Switch';
import ActionButton from '@/components/Table/actionButton';
import { CopySvg, DeleteSvg, EditSvg } from '@/images/module';
import ConfirmationModal from '@/components/Modal/ConfirmtionModal';
import DeleteConfirmationModal from '@/components/Modal/DeleteConfirmation';
import EmptyTable from '@/components/Table/EmptyTable';
import {
  ActivityCreditListSVG,
  AgreementSVG,
  CalenderSVG,
  ChangeDateSVG,
  ImportUsersSVG,
  ManageCardSVG,
  ManageGroupSVG,
  ManageSquresSVG,
  RecipeManageSVG,
  UploadActivityCreditSVG,
  WeekLabelSVG,
} from '@/images/module/challenges';
import AgreementModal from './components/AgreementModal';
import Filter from '@/components/Filter';
import Button from '@/components/Button';
import Typography from '@mui/material/Typography';
import CopyGlobalCardModal from './components/CopyGlobalCardModal';
import { scheduledChallengesColumns } from '@/utils/tableColumns';
import { DownIcon, UpIcon } from '@/images/table/table';
import styled from '@emotion/styled';
import WithRole from '@/utils/withRole';
import { useApiQueries } from '@/api';
import { modulesAccess } from '@/utils/allowRoles';
import { dispatch } from '@/redux/store';
import { setTableFilter } from '@/redux/slices/commonSlice';

const CustomTableRow: any = styled(TableRow)<{ bg: string }>`
  background-color: ${({ bg }: any) => `${bg} !important`};
`;

const Challenges = () => {
  const { addUpdateQuery, deleteQuery, getPaginationQuery } = useApiQueries();
  useLangTranslation({
    menu: ['OrgAdmin'],
    sub_menu: {
      OrgAdmin: ['Menu', 'Challenges'],
    },
  });
  const router = useRouter();
  const { user } = useAuth();

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [scheduleChallenges, setScheduleChallenges] =
    useState<any>(EMPTY_ARRAY);
  const [updateStatusModal, setOpenUpdateStatusModal] = useState(false);
  const [status, setStatus] = useState<any>(NULL);
  const [editId, setEditId] = useState<any>(NULL);
  const [agreementModal, setAgreementModal] = useState(false);
  const [copyGlobalModal, setCopyGlobalModal] = useState(false);
  const [copyModal, setCopyModal] = useState(false);
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const [paginate, setPaginate] = useState({
    total: 0,
    pages: 0,
    page: 1,
    limit: LIMIT,
  });

  const searchParams = useSearchParams();
  const searchStr: any = searchParams.get('search');
  const paramsPage: any = searchParams.get('page');
  const currentPage = paramsPage === NULL ? 1 : parseInt(paramsPage);
  const paramsLimit: any = searchParams.get('limit');
  const currentLimit = paramsLimit === NULL ? LIMIT : parseInt(paramsLimit);

  const handlePageChange = (page: number, limit: any) => {
    let route: any = setPageRoute(
      ORG_ROUTE.SCHEDULE_CHALLENGES,
      paginate.page,
      paginate.limit,
      page,
      limit
    );
    router.push(route);
    setPaginate({ ...paginate, page, limit });
  };

  useEffect(() => {
    dispatch(
      setTableFilter({ scheduleChallenge: `?${searchParams.toString()}` })
    );
  }, [searchParams]);

  useEffect(() => {
    refreshData(currentPage, searchStr, currentLimit);
  }, [currentPage, searchStr, currentLimit]);

  const refreshData = async (
    page: any,
    searchStr?: any,
    limit: any = paginate.limit
  ) => {
    const payload = {
      org_id: user.org_id,
      page,
      limit,
      search_str: searchStr || '',
    };
    setLoading(true);
    const res = await scheduleChallengePaginate(getPaginationQuery, payload);
    if (res?.success === 1) {
      setScheduleChallenges(res?.data?.list);
      setPaginate({
        ...paginate,
        total: res?.data?.total,
        pages: res?.data?.pages,
        page: res?.data?.page,
        limit: res?.data?.limit,
      });
    } else {
      setScheduleChallenges(NULL);
      serverErrorToast(res);
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (status: number) => {
    setUpdateLoading(true);

    const payload = {
      id: editId.id,
      challenge_id: editId.challenge_id,
      org_id: user.org_id,
      status,
      updateType: '2',
    };

    const res = await addUpdateScheduleChallenge(
      addUpdateQuery,
      payload,
      editId.id
    );
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleDelete = async () => {
    setUpdateLoading(true);

    const payload = {
      id: editId.id,
      challenge_id: editId.challenge_id,
    };

    const res = await deleteScheduleChallenge(deleteQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleCopyChallenge = async (id: number) => {
    setUpdateLoading(true);

    const payload = {
      id: id,
      org_id: user.org_id,
    };

    const res = await copyScheduleChallenge(addUpdateQuery, payload);
    if (res?.success === 1) {
      successToast(res?.message);
      handleClose();
      refreshData(currentPage, searchStr, currentLimit);
    } else {
      serverErrorToast(res);
    }
    setUpdateLoading(false);
  };

  const handleClose = () => {
    setEditId(NULL);
    setStatus(NULL);
    setOpenUpdateStatusModal(false);
    setOpenDeleteModal(false);
    setAgreementModal(false);
    setCopyGlobalModal(false);
    setCopyModal(false);
  };

  const handleFilterSubmit = (values: any) => {
    router.replace(
      `${ORG_ROUTE.SCHEDULE_CHALLENGES}${`?search=${encodeURIComponent(
        values.searchValue
      )}`}`
    );
  };

  const handleFilterReset = () => {
    router.replace(ORG_ROUTE.SCHEDULE_CHALLENGES);
  };

  return (
    <Fragment>
      {openDeleteModal && (
        <DeleteConfirmationModal
          openModal={openDeleteModal}
          content={'Are you sure that you want to delete this challenge?'}
          loading={updateLoading}
          toggle={handleClose}
          deleteRecord={() => handleDelete()}
        />
      )}
      {updateStatusModal && (
        <ConfirmationModal
          openModal={updateStatusModal}
          title='Change Status Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to change status?'
          action={() => handleStatusUpdate(status)}
        />
      )}
      {copyModal && (
        <ConfirmationModal
          openModal={copyModal}
          title='Copy Confirmation'
          loading={updateLoading}
          toggle={handleClose}
          description='Are you sure that you want to copy this challenge?'
          action={() => handleCopyChallenge(editId.id)}
        />
      )}
      {agreementModal && (
        <AgreementModal
          open={agreementModal}
          close={() => setAgreementModal(false)}
          scheduleId={editId.id}
        />
      )}
      {copyGlobalModal && (
        <CopyGlobalCardModal
          open={copyGlobalModal}
          close={() => setCopyGlobalModal(false)}
          scheduleId={editId.id}
        />
      )}
      <PageContainer
        moduleTitle='Challenges'
        pageTitle='Scheduled Challenges'
        plugin='Challenge'
      >
        <Filter
          handleSubmit={handleFilterSubmit}
          handleReset={handleFilterReset}
        />
        <CustomTable
          col={scheduledChallengesColumns}
          handlePageChange={handlePageChange}
          page={paginate?.page}
          totalRecords={paginate?.total}
          totalPages={paginate?.pages}
          limit={paginate?.limit}
          pagination={true}
        >
          {loading ? (
            <TableRowsLoader
              columnNum={_size(scheduledChallengesColumns)}
              rowsNum={LIMIT}
            />
          ) : _size(scheduleChallenges) === 0 ? (
            <EmptyTable colNum={_size(scheduledChallengesColumns)} />
          ) : (
            _map(scheduleChallenges, (row, index) => (
              <Fragment key={row.id}>
                <CustomTableRow
                  bg={
                    (index + 1) % 2 === 0
                      ? 'transparent'
                      : 'var(--table-background-color)'
                  }
                  className='cursor-pointer'
                >
                  <TableCell
                    onClick={() => {
                      setOpenCollapsibleRow(
                        openCollapsibleRow === row?.id ? false : row?.id
                      );
                    }}
                  >
                    <Stack
                      gap={'8px'}
                      sx={{
                        width: { md: '70%', lg: '70%' },
                      }}
                    >
                      <Typography fontWeight={500}>
                        {row.custom_cname || row.challenge.challenge_name}
                      </Typography>
                      <Stack
                        direction={'row'}
                        alignItems={'center'}
                        gap={'8px'}
                      >
                        <CalenderSVG fillColor='var(--placeholder-text-color)' />
                        <Typography
                          variant='caption'
                          color={'var(--placeholder-text-color)'}
                        >
                          {`${row.start_date} - ${row.end_date}`}
                        </Typography>
                      </Stack>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ width: '20%' }}>
                    {user.role_id !== ROLE.CHAMPION ||
                    row.created_by === user.id ? (
                      <Stack direction={'row'} alignItems={'center'}>
                        <Box mr={'16px'}>
                          <CustomizedSwitch
                            defaultChecked={row?.status === 1 ? true : false}
                            onChange={() => {
                              setEditId({
                                id: row.id,
                                challenge_id: row.challenge.id,
                              });
                              setStatus(row.status === 1 ? 0 : 1);
                              setOpenUpdateStatusModal(!updateStatusModal);
                            }}
                          />
                        </Box>
                        <ActionButton
                          icon={<DeleteSvg />}
                          title='Delete'
                          onClick={() => {
                            setOpenDeleteModal(true);
                            setEditId({
                              id: row.id,
                              challenge_id: row.challenge.id,
                            });
                          }}
                        />
                        <ActionButton
                          icon={<EditSvg />}
                          title='Edit'
                          link={`${ORG_ROUTE.SCHEDULE_CHALLENGES}/${row.id}`}
                        />
                        <ActionButton
                          icon={<CopySvg />}
                          title='Copy'
                          onClick={() => {
                            setEditId({
                              id: row.id,
                              challenge_id: row.challenge.id,
                            });
                            setCopyModal(true);
                          }}
                        />
                      </Stack>
                    ) : (
                      EMPTY_FIELD
                    )}
                  </TableCell>
                  <TableCell>
                    {(user.role_id !== ROLE.CHAMPION ||
                      row.created_by === user.id) && (
                      <ActionButton
                        icon={
                          row?.id === openCollapsibleRow ? (
                            <UpIcon />
                          ) : (
                            <DownIcon />
                          )
                        }
                        title={
                          row?.id === openCollapsibleRow ? 'Collapse' : 'Expand'
                        }
                        onClick={() =>
                          setOpenCollapsibleRow(
                            openCollapsibleRow === row?.id ? false : row?.id
                          )
                        }
                        mr='0'
                      />
                    )}
                  </TableCell>
                </CustomTableRow>
                {(user.role_id !== ROLE.CHAMPION ||
                  row.created_by === user.id) && (
                  <CustomTableRow
                    bg={
                      (index + 1) % 2 === 0
                        ? 'transparent'
                        : 'var(--table-background-color)'
                    }
                  >
                    <TableCell
                      colSpan={1}
                      sx={{
                        paddingBottom: '0 !important',
                        paddingTop: '0 !important',
                      }}
                    >
                      <Collapse
                        in={row?.id === openCollapsibleRow}
                        timeout='auto'
                        unmountOnExit
                      >
                        <Stack
                          direction={'row'}
                          flexWrap={'wrap'}
                          margin='0 0 20px 0'
                          columnGap={'20px'}
                          rowGap={'20px'}
                        >
                          <Button
                            className='outline-primary'
                            startIcon={<AgreementSVG />}
                            padding={'6px 15px'}
                            text='Agreement'
                            minwidth='fit-content'
                            onClick={() => {
                              setEditId({
                                id: row.id,
                                challenge_id: row.challenge.id,
                              });
                              setAgreementModal(true);
                            }}
                          />
                          {row.challenge_who === 'indi' && (
                            <Button
                              className='outline-primary'
                              startIcon={<ImportUsersSVG />}
                              padding={'6px 15px'}
                              text='Invite Users'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.INVITE_USERS}/${row.id}`
                                );
                              }}
                            />
                          )}
                          {row.team === 1 && (
                            <Button
                              className='outline-primary'
                              startIcon={<ManageGroupSVG />}
                              padding={'6px 15px'}
                              text='Manage Team'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.MANAGE_TEAMS}/${row.id}`
                                );
                              }}
                            />
                          )}
                          {row?.status === 1 && row?.challenge_type !== 'E' && (
                            <Button
                              className='outline-primary'
                              startIcon={<ImportUsersSVG />}
                              padding={'6px 15px'}
                              text='Import Users'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.IMPORT_CHALLENGE_USERS}/${
                                    row.id
                                  }?challengeName=${
                                    row.custom_cname ||
                                    row.challenge.challenge_name
                                  }`
                                );
                              }}
                            />
                          )}
                          {row?.team === 1 && row?.group_status === 1 && (
                            <Button
                              className='outline-primary'
                              startIcon={<ManageGroupSVG />}
                              padding={'6px 15px'}
                              text='Manage Group'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.MANAGE_GROUPS}/${row.id}`
                                );
                              }}
                            />
                          )}
                          {row?.challenge?.bio_challenge_type ===
                            'Bingo_layout' && (
                            <Fragment>
                              <Button
                                className='outline-primary'
                                startIcon={<ManageCardSVG />}
                                padding={'6px 15px'}
                                text='Manage Card'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.MANAGE_CARDS}/${row.id}`
                                  );
                                }}
                              />
                              <Button
                                className='outline-primary'
                                startIcon={<ManageSquresSVG />}
                                padding={'6px 15px'}
                                text='Manage Squares'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.MANAGE_SQUARES}/${row.id}`
                                  );
                                }}
                              />
                              <Button
                                className='outline-primary'
                                startIcon={<WeekLabelSVG />}
                                padding={'6px 15px'}
                                text='Week Label'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.WEEKS_LABEL}/${row.id}`
                                  );
                                }}
                              />
                              <Button
                                className='outline-primary'
                                startIcon={<CopySvg />}
                                padding={'6px 15px'}
                                text='Copy Global Card'
                                minwidth='fit-content'
                                onClick={() => {
                                  setEditId({
                                    id: row.id,
                                    challenge_id: row.challenge.id,
                                  });
                                  setCopyGlobalModal(true);
                                }}
                              />
                            </Fragment>
                          )}
                          {row?.challenge?.bio_challenge_type ===
                            'Healthy_habit_activity_layout' && (
                            <Fragment>
                              <Button
                                className='outline-primary'
                                startIcon={<EditSvg />}
                                padding={'6px 15px'}
                                text='Manage Activities'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.MANAGE_ACTIVITIES}/${row.id}`
                                  );
                                }}
                              />
                              <Button
                                className='outline-primary'
                                startIcon={<UploadActivityCreditSVG />}
                                padding={'6px 15px'}
                                text='Upload Activities Credit'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.UPLOAD_ACTIVITIES_CREDIT}/${row.id}`
                                  );
                                }}
                              />
                              <Button
                                className='outline-primary'
                                startIcon={<ActivityCreditListSVG />}
                                padding={'6px 15px'}
                                text='Activities Credit List'
                                minwidth='fit-content'
                                onClick={() => {
                                  router.push(
                                    `${ORG_ROUTE.ACTIVITIES_CREDIT_LIST}/${row.id}`
                                  );
                                }}
                              />
                            </Fragment>
                          )}
                          {row?.challenge_type === 'R' && (
                            <Button
                              className='outline-primary'
                              startIcon={<RecipeManageSVG />}
                              padding={'6px 15px'}
                              text='Recipe Submission'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.RECIPE_SUBMISSION_LIST}/${row.id}`
                                );
                              }}
                            />
                          )}
                          {row.is_copy === 1 && (
                            <Button
                              className='outline-primary'
                              startIcon={<ChangeDateSVG />}
                              padding={'6px 15px'}
                              text='Change Date'
                              minwidth='fit-content'
                              onClick={() => {
                                router.push(
                                  `${ORG_ROUTE.CHANGE_DATE}/${row.id}`
                                );
                              }}
                            />
                          )}
                        </Stack>
                      </Collapse>
                    </TableCell>
                    <TableCell sx={{ padding: '0 !important' }} colSpan={2} />
                  </CustomTableRow>
                )}
              </Fragment>
            ))
          )}
        </CustomTable>
      </PageContainer>
    </Fragment>
  );
};

export default WithRole(Challenges, modulesAccess.challenges);
